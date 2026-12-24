---
title: "Flujos simples, cadenas o agentes autónomos"
order: 17
duration: "20 min"
summary: "Aprende a elegir la arquitectura más sencilla que resuelva tu problema —un prompt, una secuencia fija o un agente— evitando complejidad y costes ocultos."
objective: "Evaluar cuándo conviene usar una llamada única, un flujo encadenado con reglas o un agente con herramientas y límites estrictos de iteración."
level: "Avanzado"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Necesito resolver esta tarea de forma fiable y con el mínimo coste posible:
  {{descripcion_del_problema}}

  Restricciones reales:
  - Frecuencia: {{cuantas_veces_por_dia_o_semana}}
  - Riesgo si falla: {{bajo_medio_alto}}
  - Tiempo máximo aceptable: {{segundos_o_minutos}}

  Compara brevemente tres opciones:
  1. Un único prompt estructurado.
  2. Una cadena fija de 2–3 pasos (con código entre pasos).
  3. Un agente autónomo con herramientas.

  Recomienda la opción MÁS SENCILLA que cumpla los requisitos y explica qué fallo evitaría frente a las otras dos.
checklist:
  - "Empecé probando la solución más simple posible antes de plantear un agente autónomo."
  - "Identifiqué si los pasos son predecibles (cadena fija) o dependen de decisiones dinámicas (agente)."
  - "Fijé un límite máximo de pasos/iteraciones, tiempo y coste para evitar bucles."
  - "Añadí registro legible de qué paso o herramienta se ejecutó para poder depurar fallos."
---

La palabra «agente» suena atractiva, pero añadir autonomía innecesaria suele producir sistemas **más lentos, más caros y más difíciles de depurar**. La regla profesional es empezar siempre por la arquitectura más simple que funcione.

## Escalera de complejidad (de menos a más autonomía)

| Arquitectura | Cuándo usarla | Riesgo principal |
| --- | --- | --- |
| **1. Prompt único** | Resúmenes, redacción, extracción o clasificación en un solo paso. | Se queda corto si exige varias comprobaciones independientes. |
| **2. Cadena fija (workflow)** | Tareas repetibles con orden conocido: extraer → validar → redactar. | Menos flexible ante casos completamente imprevistos. |
| **3. Enrutador** | Clasificar la petición primero y enviarla al prompt o modelo adecuado. | Un fallo en la clasificación manda el caso por la ruta equivocada. |
| **4. Agente autónomo** | Tareas abiertas donde no sabes de antemano cuántos pasos o herramientas harán falta (ej. depurar un repo real). | Bucles, latencia alta, coste impredecible y errores acumulados. |

## Tres señales de que NO necesitas un agente

- Siempre ejecutas exactamente los mismos pasos en el mismo orden.
- El error de un solo paso sin supervisión tendría coste económico, legal o de reputación.
- Aún no tienes una forma clara de verificar si la tarea terminó bien.

## Si sí necesitas un agente, acótalo

Todo agente en producción debería llevar cuatro frenos básicos:

1. **Límite de iteraciones**: corta el proceso si supera un número razonable de pasos (por ejemplo, 5–10 turnos).
2. **Herramientas con permiso mínimo**: no des acceso de escritura o borrado si solo necesita leer.
3. **Condición explícita de parada**: define qué criterio demuestra que la tarea está completa o cuándo debe pedir ayuda humana.
4. **Trazabilidad**: guarda un resumen de cada herramienta invocada y su salida para saber por qué falló cuando algo salga mal.

> La madurez en ingeniería con IA se nota cuando resuelves en dos pasos predecibles lo que otro intentó resolver con un enjambre de agentes.
