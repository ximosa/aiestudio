import type { APIRoute } from 'astro';
import { getGeminiClient } from '../../lib/gemini';

export const prerender = false;

const MODEL_ID = 'gemini-helium';

const ALLOWED_FORMATS = new Set([
  'Automático (el más útil)',
  'Lista estructurada',
  'Tabla comparativa',
  'Paso a paso',
  'Correo o mensaje',
  'Código o script',
  'Código para agente IA',
  'JSON / esquema',
]);

const ALLOWED_TONES = new Set([
  'Directo y profesional',
  'Claro y didáctico',
  'Ejecutivo breve',
  'Técnico preciso',
  'Cercano y sereno',
]);

interface GenerateRequestBody {
  goal?: unknown;
  context?: unknown;
  outputFormat?: unknown;
  tone?: unknown;
  includeExample?: unknown;
  includeVerification?: unknown;
}

interface GeneratedPromptPayload {
  title: string;
  prompt: string;
  variables: string[];
  improvements: string[];
  checklist: string[];
  followUpPrompt: string;
}

const SYSTEM_INSTRUCTION = `Eres un ingeniero de prompts sénior y editor técnico de un curso práctico en español sobre uso eficaz de inteligencia artificial.

Tu trabajo es transformar la intención en bruto del usuario en un prompt sobresaliente, listo para copiar y pegar en cualquier modelo de lenguaje moderno, aplicando estos principios:
1. Estructura clara con rol o perspectiva pertinente, contexto concreto, tarea inequívoca, formato de salida exacto y restricciones verificables.
2. Usa español natural, preciso y sin relleno enfático (evita clichés, adjetivos vacíos o preámbulos innecesarios).
3. Marca claramente los datos que el usuario deba aportar con marcadores legibles entre dobles llaves, por ejemplo {{texto_original}} o {{audiencia}}.
4. Cuando corresponda, añade reglas de abstención anti-alucinación ("si falta un dato, indícalo en lugar de inventarlo").
5. No inventes cifras, fechas ni políticas internas del usuario.
6. Incluye un prompt breve de seguimiento para iterar o corregir la salida sin empezar de cero.
7. Mantén el prompt final limpio, directo y directamente reutilizable.
8. Si el formato solicitado es "Código para agente IA", estructura el prompt para que un agente de programación ejecute sin ambigüedad: contexto y stack del repositorio, archivos/rutas permitidas y qué NO tocar, objetivo técnico y criterios de aceptación verificables, plan breve previo si aplica y comandos concretos de verificación (lint, tests, build).`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Título corto y descriptivo del prompt generado (máximo 8 palabras).',
    },
    prompt: {
      type: 'string',
      description:
        'Prompt completo, estructurado en español y listo para copiar y pegar, usando {{variables}} para los datos que el usuario deba completar.',
    },
    variables: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Lista breve de marcadores {{variable}} presentes en el prompt con una explicación de una línea sobre qué pegar en cada uno.',
    },
    improvements: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Entre 3 y 4 motivos concretos por los que esta versión funciona mejor que una petición ambigua.',
    },
    checklist: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Entre 3 y 4 comprobaciones rápidas que el usuario debería hacer al revisar la respuesta del modelo.',
    },
    followUpPrompt: {
      type: 'string',
      description:
        'Un segundo prompt breve y quirúrgico para refinar o depurar el resultado en la siguiente iteración.',
    },
  },
  required: ['title', 'prompt', 'variables', 'improvements', 'checklist', 'followUpPrompt'],
} as const;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function getHttpStatusFromError(err: unknown): { status: number; message: string } {
  if (err instanceof Error && err.name === 'MissingApiKeyError') {
    return {
      status: 500,
      message:
        'El servicio de generación no tiene una clave GEMINI_API_KEY configurada. Revisa el panel de Settings > Secrets.',
    };
  }

  const raw = err instanceof Error ? err.message : String(err);
  const errObj = err && typeof err === 'object' ? (err as Record<string, unknown>) : {};
  const extraDetail =
    typeof errObj.body === 'string'
      ? errObj.body
      : typeof errObj.rawBody === 'string'
        ? errObj.rawBody
        : errObj.error
          ? JSON.stringify(errObj.error)
          : '';
  const combined = extraDetail ? `${raw} ${extraDetail}` : raw;

  const errStatus = typeof errObj.status === 'number' ? errObj.status : 0;
  const statusMatch = combined.match(/\b(400|401|403|404|429|500|502|503|504)\b/);
  const code = errStatus || (statusMatch ? Number(statusMatch[1]) : 0);

  if (
    code === 403 ||
    code === 401 ||
    combined.includes('PERMISSION_DENIED') ||
    combined.includes('API_KEY_INVALID') ||
    combined.includes('API key not valid')
  ) {
    return {
      status: 403,
      message:
        'La clave GEMINI_API_KEY no es válida o no tiene permisos. Revísala o selecciona una clave válida en Settings > Secrets.',
    };
  }

  if (code === 429 || combined.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Se ha alcanzado el límite de solicitudes o cuota disponible. Espera unos segundos o selecciona una clave con facturación en Settings > Secrets.',
    };
  }

  if (code === 404 || combined.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'El modelo configurado no está disponible en este momento.',
    };
  }

  return {
    status: 502,
    message: 'No se pudo generar el prompt en este momento. Inténtalo de nuevo en unos segundos.',
  };
}

export const POST: APIRoute = async ({ request }) => {
  let body: GenerateRequestBody;
  try {
    body = (await request.json()) as GenerateRequestBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Solicitud JSON no válida.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const goal = cleanString(body.goal, 3000);
  if (goal.length < 6) {
    return new Response(
      JSON.stringify({ error: 'Describe con un poco más de detalle lo que quieres conseguir (mínimo 6 caracteres).' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  const context = cleanString(body.context, 2000);
  const rawFormat = cleanString(body.outputFormat, 80);
  const outputFormat = ALLOWED_FORMATS.has(rawFormat) ? rawFormat : 'Automático (el más útil)';
  const rawTone = cleanString(body.tone, 80);
  const tone = ALLOWED_TONES.has(rawTone) ? rawTone : 'Directo y profesional';
  const includeExample = Boolean(body.includeExample);
  const includeVerification = body.includeVerification !== false;

  const userPrompt = [
    `Objetivo principal del usuario:\n${goal}`,
    context ? `Contexto, audiencia o restricciones adicionales:\n${context}` : null,
    `Formato de salida preferido: ${outputFormat}`,
    outputFormat === 'Código para agente IA'
      ? 'Nota específica: optimiza el prompt para delegar una tarea a un agente de programación IA (incluye alcance exacto, archivos a tocar y prohibidos, criterios de aceptación, casos borde y verificación con tests/build).'
      : null,
    `Tono deseado: ${tone}`,
    `Incluir hueco para ejemplo (few-shot): ${includeExample ? 'Sí' : 'No'}`,
    `Incluir regla explícita de verificación / abstención ante datos ausentes: ${includeVerification ? 'Sí' : 'No'}`,
    'Diseña ahora el prompt más eficaz posible siguiendo las instrucciones del sistema.',
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const ai = getGeminiClient();

    const interaction = await ai.interactions.create({
      model: MODEL_ID,
      system_instruction: SYSTEM_INSTRUCTION,
      input: userPrompt,
      store: false,
      generation_config: {
        thinking_level: 'high',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA,
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return new Response(
        JSON.stringify({ error: 'El modelo devolvió una respuesta vacía. Inténtalo de nuevo.' }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    let parsed: GeneratedPromptPayload;
    try {
      parsed = JSON.parse(rawText) as GeneratedPromptPayload;
    } catch {
      return new Response(
        JSON.stringify({ error: 'La respuesta del modelo no tuvo el formato estructurado esperado. Prueba de nuevo.' }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const result: GeneratedPromptPayload = {
      title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : 'Prompt optimizado',
      prompt: typeof parsed.prompt === 'string' ? parsed.prompt.trim() : '',
      variables: Array.isArray(parsed.variables)
        ? parsed.variables.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        : [],
      improvements: Array.isArray(parsed.improvements)
        ? parsed.improvements.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        : [],
      checklist: Array.isArray(parsed.checklist)
        ? parsed.checklist.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        : [],
      followUpPrompt: typeof parsed.followUpPrompt === 'string' ? parsed.followUpPrompt.trim() : '',
    };

    if (!result.prompt) {
      return new Response(
        JSON.stringify({ error: 'No se pudo extraer el prompt final. Inténtalo de nuevo.' }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('[api/generar-prompt] Error al llamar a Gemini:', err);
    const { status, message } = getHttpStatusFromError(err);
    return new Response(JSON.stringify({ error: message }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
