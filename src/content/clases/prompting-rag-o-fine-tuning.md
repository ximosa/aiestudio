---
title: "Prompting, RAG o fine-tuning: cómo elegir sin malgastar"
order: 20
duration: "20 min"
summary: "Aprende cuándo basta afinar el prompt, cuándo conviene recuperar documentos (RAG) y en qué pocos casos compensa entrenar un modelo con ajuste fino."
objective: "Elegir la técnica de adaptación más barata y reversible para un problema real antes de invertir tiempo y dinero en preparar conjuntos de entrenamiento."
level: "Avanzado"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Evalúa cuál es la técnica mínima adecuada para este problema:
  - Caso de uso: {{descripcion_del_problema}}
  - Volumen aproximado: {{peticiones_al_mes}}
  - ¿El conocimiento cambia con frecuencia?: {{si_o_no}}
  - Ejemplos reales etiquetados disponibles: {{cantidad}}

  Compara en una tabla:
  Enfoque (Prompting / RAG / Fine-tuning) | ¿Resuelve el problema? | Coste y mantenimiento | Riesgo principal.

  Termina con una recomendación concreta de por qué empezar y qué señal justificaría pasar al siguiente nivel.
checklist:
  - "Probé primero prompting estructurado y ejemplos few-shot sobre al menos 5 casos reales."
  - "Verifiqué si el fallo es de conocimiento actualizado (RAG) o de estilo/formato repetitivo (fine-tuning)."
  - "Comprobé si cuento con suficientes ejemplos limpios y revisados antes de plantear ajuste fino."
  - "Incluí en la decisión el coste de mantener y reentrenar cuando cambie el modelo base."
---

El error más caro al escalar un proyecto con IA es **saltar al *fine-tuning* demasiado pronto**. En la gran mayoría de casos cotidianos, mejorar el contexto o añadir recuperación de documentos resuelve el problema más rápido y con una fracción del coste.

## Qué resuelve realmente cada enfoque

| Técnica | Sirve mejor para | NO sirve bien para |
| --- | --- | --- |
| **Prompting + ejemplos** | Definir tarea, tono, estructura y reglas claras al instante. | Memorizar cientos de páginas cambiantes. |
| **RAG (recuperación)** | Responder con datos actualizados, manuales internos y citas exactas. | Enseñar un formato ultra específico repetido miles de veces sin coste de tokens. |
| **Fine-tuning (ajuste fino)** | Fijar estilo, clasificación especializada o formato estable a gran volumen con modelos pequeños. | Inyectar hechos nuevos que cambian cada semana (sigue pudiendo inventarlos). |

## Regla de escalado en tres pasos

1. **Empieza siempre por prompt + evaluación** (Clases 02 y 10): el 80% de los problemas de calidad se resuelven aquí.
2. **Añade RAG si faltan datos propios o recientes** (Clase 15): así actualizas información editando documentos, no reentrenando modelos.
3. **Considera *fine-tuning* solo cuando**: tienes cientos o miles de ejemplos de alta calidad ya validados, un caso de uso muy repetitivo y necesitas reducir latencia/coste usando un modelo más pequeño.

## Costes ocultos del ajuste fino

Antes de comprometerte con un entrenamiento propio, recuerda tres cargas permanentes:

- **Limpiar y etiquetar datos**: si tus ejemplos tienen errores o contradicciones, el modelo los aprenderá con fidelidad.
- **Evaluación rigurosa**: necesitas un conjunto de prueba separado para comprobar que no empeora en casos nuevos.
- **Mantenimiento ante nuevos modelos**: cada pocos meses sale un modelo base mejor que muchas veces iguala o supera un ajuste fino antiguo sin necesidad de reentrenar.

> El *fine-tuning* es una optimización de segunda fase, no el punto de partida: primero hazlo funcionar con prompts claros y fuentes frescas.
