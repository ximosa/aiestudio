---
title: "Ingeniería de contexto y memoria de proyecto"
order: 14
duration: "20 min"
summary: "Organiza instrucciones de sistema, archivos de contexto como AGENTS.md y resúmenes de sesión para que la IA mantenga coherencia sin arrastrar ruido."
objective: "Construir un paquete mínimo de contexto reutilizable que mejore la precisión del modelo entre sesiones largas sin desperdiciar tokens ni contradecir reglas previas."
level: "Intermedio"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Voy a empezar una sesión nueva sobre un proyecto existente.
  Antes de proponer cambios, resume en máximo 10 líneas qué reglas, restricciones y decisiones arquitectónicas se desprenden del siguiente contexto.
  Después, señala si falta algún dato imprescindible o si detectas contradicciones.

  <contexto_proyecto>
  {{pega_tu_resumen_o_AGENTS_md}}
  </contexto_proyecto>

  Tarea actual:
  {{que_necesitas_hoy}}
checklist:
  - "Consolidé las reglas estables (stack, estilo, límites y glosario) en un archivo breve y actualizado."
  - "Recorté historial antiguo, borradores descartados y archivos irrelevantes antes de iniciar la tarea."
  - "Separé las instrucciones permanentes de los datos variables de la consulta actual."
  - "Al cambiar de tema o tras varias iteraciones, generé un resumen limpio para abrir una sesión nueva."
---

En la práctica, la mayoría de los fallos de un modelo avanzado no ocurren por «falta de inteligencia», sino por **contexto defectuoso**: información vital ausente, reglas contradictorias o páginas enteras de historial obsoleto que diluyen lo importante.

## Qué es (y qué no es) ingeniería de contexto

A diferencia del prompt puntual (una orden aislada), la **ingeniería de contexto** decide qué conjunto exacto de información entra en la ventana de trabajo del modelo en cada momento.

| Capa de contexto | Qué contiene | Cuándo cambiarla |
| --- | --- | --- |
| **Instrucciones permanentes** | Rol, tono, formato, reglas de seguridad, `AGENTS.md` | Solo cuando cambia el proyecto o el proceso. |
| **Referencia selectiva** | Fragmentos de documentación, esquema de datos, ejemplos vigentes | Según la tarea concreta del día. |
| **Estado de sesión** | Decisiones ya tomadas y qué queda pendiente | Se compacta al cerrar cada hito. |
| **Petición actual** | Objetivo concreto, restricciones de este turno y archivo a editar | En cada interacción. |

## Cómo mantener un archivo de contexto útil (`AGENTS.md` o manual breve)

Un buen archivo de contexto se lee en menos de dos minutos y responde solo a lo que el modelo **no puede adivinar**:

- **Objetivo y audiencia**: qué construyes y para quién.
- **Stack y convenciones reales**: versiones clave, estructura de carpetas y comandos exactos.
- **Límites explícitos**: qué no debe tocarse, qué librerías evitar y qué criterios de calidad aplican.
- **Glosario breve**: términos propios del negocio para mantener consistencia en textos y nombres.

Evita convertirlo en un diario interminable. Cada vez que añadas una regla nueva, revisa si invalida alguna antigua.

## Traspaso limpio entre sesiones

Cuando un hilo se alarga y notas que el modelo repite errores o ignora indicaciones del inicio, aplica este cierre de 30 segundos:

1. Pide un bloque estructurado con: *estado actual*, *decisiones cerradas*, *archivos modificados* y *siguiente paso exacto*.
2. Revisa que no arrastre suposiciones incorrectas.
3. Abre una conversación limpia y pega únicamente ese resumen + la siguiente tarea.

> Más contexto no siempre significa mejor respuesta: el objetivo es entregar **la mínima información suficiente** sin ruido ni contradicciones.
