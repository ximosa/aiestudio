---
title: "IA local: qué puedes hacer, límites y cómo sacarle partido"
order: 13
duration: "25 min"
summary: "Ejecuta modelos en tu propio ordenador para ganar privacidad y trabajar sin conexión: descubre para qué sí sirven, dónde se quedan cortos y cómo ajustar tus prompts."
objective: "Decidir con realismo qué tareas conviene ejecutar en local frente a la nube, dimensionar el hardware necesario y adaptar tus prompts para obtener el máximo rendimiento en modelos compactos."
level: "Avanzado"
module: "Módulo 4 · Especialización y sistemas"
draft: false
promptExample: |
  Lee únicamente el texto dentro de <documento>.
  Devuelve una tabla Markdown con 3 columnas: Dato | Valor | Duda.
  Extrae solo: fecha, responsable, acción y fecha límite.
  Si un campo no aparece, escribe "Falta".
  No añadas introducción ni explicación final.

  <documento>
  {{pega_un_fragmento_breve_y_privado}}
  </documento>
checklist:
  - "Comprobé si la tarea prioriza privacidad o uso offline frente a razonamiento profundo."
  - "Elegí un tamaño de modelo y cuantización acorde a mi RAM/VRAM disponible sin saturar el equipo."
  - "Recorté el contexto y dividí el encargo en pasos cortos (un solo objetivo por mensaje)."
  - "Probé el resultado con 3 casos reales y reservé los modelos en la nube para tareas complejas."
---

Ejecutar una **IA local** significa descargar los pesos de un modelo abierto y hacerlo funcionar directamente en tu ordenador (con herramientas de escritorio o servidor local como Ollama, LM Studio o llama.cpp), sin enviar datos a terceros.

## Qué puedes hacer muy bien en local

| Caso de uso | Encaje en local | Ventaja principal |
| --- | --- | --- |
| Resumir o anonimizar documentos privados | Alto | Ningún dato sale de tu equipo. |
| Clasificar, etiquetar o extraer campos simples en lote | Alto | Cero coste por token al procesar cientos de notas. |
| Redacción básica, traducciones cortas y lluvia de ideas offline | Alto | Funciona en trenes, aviones o redes restringidas. |
| Transcripción de voz a texto y búsqueda semántica local | Alto | Muy buena calidad con modelos especializados pequeños. |
| Autocompletado de código sencillo y scripts breves | Medio | Útil para boilerplate y utilidades pequeñas. |

## Hasta dónde llegan (límites reales)

Conviene evitar expectativas irreales para no perder tiempo afinando un modelo pequeño en una tarea que le queda grande:

- **Hardware y memoria**: la calidad depende sobre todo de la memoria disponible (VRAM de la GPU o memoria unificada en portátil). Si el modelo no cabe en memoria rápida, la velocidad cae de golpe.
- **Razonamiento complejo y código en varios archivos**: en arquitectura, depuración difícil o tareas agénticas largas, los modelos grandes en la nube siguen teniendo un margen claro de precisión.
- **Contexto efectivo más corto**: aunque un modelo local anuncie una ventana de contexto amplia, al llenarla consume mucha más memoria y pierde atención más rápido que en la nube.
- **Sin búsqueda ni actualidad**: un modelo local desconectado no conoce cambios recientes salvo que le conectes tus propios archivos o un buscador.
- **Pérdida por cuantización**: para que quepan en casa, los modelos se comprimen (por ejemplo, a 4 u 8 bits). Eso ahorra memoria, pero puede afectar sobre todo a código sutil, matemáticas y seguimiento estricto de formatos largos.

## Referencia rápida de hardware

| Memoria disponible (VRAM / unificada) | Tamaño orientativo cómodo | Uso razonable |
| --- | --- | --- |
| **8 GB** | Modelos pequeños (3B–8B cuantizados) | Resúmenes cortos, clasificación, notas y uso offline básico. |
| **16–24 GB** | Modelos medianos (8B–14B/32B muy cuantizados) | Redacción fluida, extracción de tablas y ayuda diaria de código. |
| **32–64 GB o más** | Modelos grandes (32B–70B cuantizados) | Análisis más largo, desarrollo asistido exigente y varios servicios locales. |

## Cómo usar las IA locales lo mejor posible

### 1. Usa una estrategia híbrida

No elijas entre todo local o todo nube. Lo más eficaz suele ser:

- **Local** para notas privadas, preprocesado, anonimización y alto volumen repetitivo.
- **Nube** para diseño complejo, depuración difícil, investigación actual o evaluación crítica.

### 2. Simplifica el prompt al máximo

Los modelos compactos rinden mucho peor con instrucciones largas, contradictorias o adornadas:

- **Una sola tarea por turno** en lugar de pedir resumen + tabla + correo + lista de riesgos a la vez.
- **Frases cortas y verbos concretos** (*extrae*, *clasifica*, *enumera*, *traduce*).
- **Un ejemplo breve vale oro**: mostrar una fila o formato exacto reduce drásticamente errores de estructura.
- **Usa delimitadores claros** (`<documento>...</documento>` o triples comillas) para separar datos de órdenes.

### 3. Cuida velocidad y contexto

- Empieza con una ventana de contexto ajustada a la tarea en lugar de subirla al máximo «por si acaso».
- Si el modelo entra en bucle o se vuelve lento, cierra el hilo y vuelve a empezar solo con el fragmento necesario.
- Usa una temperatura baja o salida estructurada si necesitas respuestas repetibles y tablas limpias.

> La IA local brilla cuando la tratas como una herramienta privada, rápida y especializada para tareas concretas —no cuando le exiges imitar a un modelo gigante en cada pregunta.
