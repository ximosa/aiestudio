---
title: "RAG y bases de conocimiento propias"
order: 15
duration: "25 min"
summary: "Conecta documentos extensos a un modelo sin inventar respuestas: cuándo basta pegar contexto, cómo fragmentar archivos y cómo exigir citas fieles."
objective: "Elegir correctamente entre contexto directo, búsqueda estructurada y RAG, aplicando reglas claras de recuperación y citación para responder solo desde fuentes propias."
level: "Avanzado"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Responde a la pregunta usando EXCLUSIVAMENTE los fragmentos recuperados dentro de <fuentes>.

  Reglas obligatorias:
  1. Cita el identificador exacto del fragmento ([F1], [F2]...) junto a cada afirmación clave.
  2. Si los fragmentos no contienen información suficiente para responder, escribe exactamente: "No consta en la documentación recuperada" e indica qué dato falta.
  3. No mezcles conocimiento general ni deduzcas políticas no escritas.

  <fuentes>
  [F1] {{titulo_y_texto_fragmento_1}}
  [F2] {{titulo_y_texto_fragmento_2}}
  </fuentes>

  Pregunta:
  {{pregunta_del_usuario}}
checklist:
  - "Evalué si mis documentos caben directamente en el contexto antes de montar una arquitectura RAG."
  - "Dividí el material respetando secciones lógicas (títulos, cláusulas, artículos) y conservé metadatos (fecha, versión)."
  - "Probé tanto preguntas con respuesta clara como preguntas sin respuesta para comprobar la abstención."
  - "Exigí citas con identificador de fuente y comprobé que el modelo no contradiga el fragmento original."
---

**RAG** (*Retrieval-Augmented Generation*, generación aumentada por recuperación) consiste en buscar primero los fragmentos relevantes de tus propios documentos y pasar **solo esos trozos** al modelo para que redacte la respuesta.

## ¿Necesitas RAG de verdad?

Antes de construir índices vectoriales o bases de datos especializadas, comprueba qué opción encaja con el tamaño de tu biblioteca:

| Volumen documental | Enfoque más simple | Motivo |
| --- | --- | --- |
| Menos de ~30 páginas estables | Pegar en el contexto o caché | Cero complejidad de búsqueda y visión global completa. |
| 30–500 documentos que cambian | Búsqueda por palabra clave + filtros | Más rápida, predecible y fácil de depurar. |
| Miles de documentos o consultas frecuentes | RAG híbrido (texto exacto + semántica) | Recupera sinónimos y códigos exactos sin saturar el prompt. |

## Los tres fallos más comunes en RAG (y cómo evitarlos)

La mayoría de los errores no vienen de la redacción del modelo, sino de la **recuperación**:

1. **Fragmentos cortados a ciegas**: trocear cada 500 caracteres sin respetar títulos rompe tablas, excepciones y definiciones. Divide por secciones lógicas e incluye el título del documento en cada bloque.
2. **Documentos obsoletos mezclados**: si conviven la política de 2023 y la de 2026 sin metadato de fecha, el modelo citará cualquiera. Guarda siempre `fecha`, `versión` y `estado` y filtra los archivos vigentes.
3. **Solo búsqueda semántica**: los *embeddings* son buenos con sinónimos, pero fallan con códigos internos, SKUs, siglas o nombres exactos. Combina siempre búsqueda literal con similitud semántica.

## Evalúa recuperación y respuesta por separado

Cuando un sistema RAG falla, haz dos preguntas distintas:

- **¿El fragmento correcto llegó al prompt?** Si no, el fallo está en el troceado, los metadatos o la búsqueda.
- **¿Llegó el fragmento correcto, pero el modelo lo distorsionó?** Si ocurrió eso, refuerza las reglas de citación y abstención del prompt.

> En sistemas de conocimiento propio, la precisión depende mucho más de **qué fragmentos recuperas y si están al día** que de elegir el modelo más grande.
