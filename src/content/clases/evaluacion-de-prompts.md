---
title: "Evaluación real de prompts y mini-pruebas"
order: 10
duration: "25 min"
summary: "Deja de elegir prompts o modelos 'a ojo': construye un pequeño conjunto de 5 a 10 casos reales para medir calidad, consistencia y fallos antes de estandarizar."
objective: "Diseñar una matriz mínima de evaluación que permita comparar dos versiones de un prompt o dos modelos distintos con criterios objetivos."
level: "Avanzado"
module: "Módulo 4 · Especialización y sistemas"
draft: false
promptExample: |
  Actúa como evaluador imparcial de calidad.
  Voy a mostrarte un caso de entrada y dos respuestas candidatas (Versión A y Versión B) generadas por dos prompts distintos.

  Evalúa ambas usando únicamente esta rúbrica (0 = no cumple, 1 = parcial, 2 = cumple bien):
  1. Fidelidad: no inventa datos ausentes en la entrada.
  2. Formato: respeta la estructura y longitud pedidas.
  3. Utilidad directa: puede usarse sin reescritura pesada.
  4. Casos borde: gestiona correctamente datos vacíos o ambiguos.

  Entrega:
  - Tabla comparativa con puntuación por criterio y motivo breve con evidencia literal.
  - Qué fallo concreto corregirías en la versión ganadora.

  Entrada:
  {{caso_de_prueba}}

  Versión A:
  {{salida_a}}

  Versión B:
  {{salida_b}}
checklist:
  - "Reuní al menos 5 casos reales (incluyendo 2 casos difíciles o incompletos)."
  - "Definí 3 o 4 criterios concretos de éxito antes de ejecutar la comparación."
  - "Probé ambas versiones en sesiones limpias para que una no contamine a la otra."
  - "Registré qué versión ganó y en qué tipo de caso falló cada una."
---

Cuando un prompt va a usarse muchas veces o por todo un equipo, cambiar una frase «porque parece sonar mejor» puede arreglar un ejemplo y estropear otros tres. La solución no requiere infraestructura compleja: basta una **mini-evaluación** de diez minutos.

## Cómo montar tu batería de 5–10 casos

No pruebes solo con un caso ideal. Incluye variedad deliberada:

- **2–3 casos típicos**: los que ocurren cada semana.
- **2 casos borde**: texto muy corto, muy largo, con formato raro o con información contradictoria.
- **1–2 casos trampa**: falta un dato obligatorio (para comprobar que el modelo avisa en vez de inventar).

## Define criterios binarios o simples

Evita notas ambiguas tipo «me gusta un 8/10». Usa criterios verificables por cualquiera:

| Criterio | Pregunta comprobable |
| --- | --- |
| **Fidelidad** | ¿Todos los datos mencionados aparecen en la entrada? |
| **Formato** | ¿Respeta exactamente las columnas, secciones o límite de palabras? |
| **Abstención** | Cuando falta un dato, ¿lo señala sin suponerlo? |
| **Tiempo de edición** | ¿Cuántas líneas tienes que corregir manualmente antes de usarlo? |

## Cómo ejecutar la comparación sin sesgo

1. **Aísla cada prueba**: usa un chat nuevo o una llamada sin historial para cada versión.
2. **Oculta el origen si es posible**: etiqueta las salidas como *A* y *B* al revisarlas para no favorecer al modelo más caro o al prompt nuevo.
3. **Mide también coste y latencia**: si un prompt más corto con un modelo ligero empata en calidad y responde en la mitad de tiempo, gana la opción sencilla.

## Cuándo volver a evaluar

Repite esta batería rápida en solo dos momentos: cuando cambies de modelo o cuando actualices una plantilla crítica de equipo. Diez minutos de prueba ahorran semanas de correcciones silenciosas.

> Un prompt no es «bueno» porque brilló una vez en tu ejemplo favorito, sino porque resiste casos incompletos sin romperse.
