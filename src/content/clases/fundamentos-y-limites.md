---
title: "Fundamentos y límites del modelo"
order: 1
duration: "15 min"
summary: "Comprende cómo genera respuestas un modelo de lenguaje, por qué aparecen alucinaciones y qué tareas conviene verificar siempre."
objective: "Distinguir entre tareas de alta fiabilidad y tareas donde el modelo puede inventar datos, aplicando tres controles básicos antes de usar cualquier respuesta."
level: "Inicial"
module: "Módulo 1 · Bases prácticas"
draft: false
promptExample: |
  Voy a resumir una normativa interna antes de enviarla a mi equipo.
  Primero, responde solo con información presente en el texto que pegaré debajo.
  Si un dato no aparece explícitamente, escribe: "No consta en el documento".
  Al final, añade una lista titulada "Afirmaciones a verificar" con cifras, fechas o excepciones.

  Texto:
  [Pega aquí el documento original]
checklist:
  - "Identifiqué si mi tarea pide redactar/estructurar (alta fiabilidad) o recordar hechos exactos (riesgo de invención)."
  - "Incluí en el prompt el texto fuente cuando la precisión era crítica."
  - "Comprobé manualmente fechas, nombres propios, cifras y referencias legales."
  - "Separé claramente hechos verificados de suposiciones o sugerencias del modelo."
---

Un modelo de lenguaje no consulta una base de datos de verdades ni razona como una hoja de cálculo: predice la continuación más plausible de un texto a partir de patrones estadísticos. Entender esta mecánica ahorra horas de frustración desde el primer día.

## Qué hace bien y dónde suele fallar

La eficacia real empieza por delegar al modelo el tipo de trabajo que domina y mantener bajo control humano aquello donde un error cuesta caro.

| Tipo de tarea | Fiabilidad habitual | Qué debes hacer |
| --- | --- | --- |
| Resumir, reescribir o cambiar tono de un texto dado | Alta | Revisa que no haya omitido matices clave. |
| Generar borradores, esquemas y alternativas | Alta | Evalúa criterio y ajusta al contexto real. |
| Extraer datos estructurados de documentos pegados | Media-alta | Comprueba campos vacíos y casos borde. |
| Recordar cifras exactas, leyes recientes o enlaces | Baja | Exige fuente externa y verifica siempre. |
| Cálculos financieros o lógica aritmética encadenada | Media-baja | Ejecuta el cálculo en hoja de cálculo o código. |

## Tres límites que gobiernan cada conversación

### 1. Alucinaciones con tono seguro

Cuando el modelo no conoce una respuesta exacta, rara vez dice «no lo sé» por iniciativa propia. Suele redactar una afirmación plausible con un tono igual de firme que cuando acierta. La fluidez no es prueba de veracidad.

### 2. Ventana de contexto finita

Toda conversación tiene un límite de memoria de trabajo. A medida que acumulas mensajes largos, archivos y correcciones contradictorias, el modelo presta menos atención a los detalles del centro. Cuando cambies de tema o superes varias rondas de correcciones, abre un hilo nuevo con un resumen limpio.

### 3. Falta de conocimiento de tu entorno

El modelo no ve tus decisiones previas, tus restricciones internas ni la audiencia exacta salvo que tú se las entregues. Dos frases precisas de contexto valen más que tres párrafos de instrucciones genéricas.

## Protocolo rápido de verificación

Antes de copiar una respuesta a un correo, informe o documento público, aplica tres comprobaciones de treinta segundos:

1. **Pide explícitamente abstención**: añade «Si falta un dato en el texto, indícalo en lugar de suponerlo».
2. **Aísla los datos comprobables**: solicita una lista final con todas las cifras, nombres, fechas y supuestos usados.
3. **Contrasta con la fuente primaria**: abre el archivo original o la documentación oficial para los puntos de esa lista.

> Regla de oro: usa el modelo para pensar más rápido y redactar mejor, nunca para sustituir la fuente de verdad en decisiones que afectan a terceros.
