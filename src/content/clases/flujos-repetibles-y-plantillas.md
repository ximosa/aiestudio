---
title: "Flujos de trabajo repetibles y plantillas"
order: 5
duration: "25 min"
summary: "Deja de improvisar desde cero cada semana: convierte tareas recurrentes en plantillas reutilizables con variables claras y criterios de calidad fijos."
objective: "Diseñar una plantilla operativa con entradas delimitadas, pasos encadenados y criterios de revisión para ahorrar tiempo en tareas semanales."
level: "Intermedio"
module: "Módulo 3 · Criterio y escala"
draft: false
promptExample: |
  # Plantilla: Acta ejecutiva de reunión

  ## Entradas
  - Tipo de reunión: {{tipo}}
  - Participantes o roles: {{roles}}
  - Notas en bruto:
  {{notas}}

  ## Instrucciones
  1. Resume las decisiones cerradas (solo acuerdos confirmados, no ideas sueltas).
  2. Crea una tabla de próximos pasos: Acción | Responsable | Fecha límite | Dependencia.
  3. Lista las preguntas abiertas que requieren seguimiento.

  ## Criterios de calidad
  - Si falta responsable o fecha, escribe "Por asignar" (nunca lo inventes).
  - Máximo 1 página de lectura.
  - Español directo, sin valoraciones personales.
checklist:
  - "Identifiqué una tarea que repito al menos una vez por semana."
  - "Separé la parte fija (instrucciones y criterios) de las variables entre {{llaves}}."
  - "Encadené tareas complejas en 2 o 3 pasos en lugar de un prompt gigante."
  - "Guardé la plantilla en un lugar accesible y anoté qué versión funciona mejor."
---

La eficacia sostenida no viene de escribir prompts ingeniosos una sola vez, sino de construir **procedimientos repetibles** que te den resultados consistentes cualquier martes por la mañana.

## Qué conviene convertir en plantilla

Busca tareas que cumplan estas tres condiciones:

1. **Se repiten** cada semana o en cada proyecto (actas, resúmenes de incidencias, revisiones de texto, propuestas comerciales).
2. **Tienen un formato reconocible** que tu equipo ya entiende.
3. **Suelen consumir tiempo de arranque** frente a la página en blanco.

## Anatomía de una plantilla reutilizable

Guarda tus plantillas en texto plano o Markdown con cuatro secciones estables:

- **Objetivo**: una línea que explique para qué sirve y cuándo usarla.
- **Entradas variables**: marcadas con `{{nombre}}` para rellenar sin editar las reglas.
- **Proceso**: los pasos ordenados que debe seguir el modelo.
- **Criterios de revisión**: cómo sabrás tú (en diez segundos) si el resultado está listo.

## Encadena pasos cuando la tarea sea compleja

Un único prompt que intenta investigar, estructurar, redactar y revisar al mismo tiempo suele rendir peor que una secuencia breve de dos o tres pasos:

| Paso | Entrada | Salida |
| --- | --- | --- |
| **1. Síntesis** | Notas largas o varios documentos | Lista de hechos, requisitos y huecos |
| **2. Estructura** | Salida aprobada del paso 1 | Esquema por secciones o tabla |
| **3. Redacción** | Esquema validado + tono | Borrador final listo para revisión humana |

La ventaja de encadenar es que corriges los fallos **antes** de que se propaguen al borrador largo. Si el paso 1 omite un requisito importante, lo detectas en medio minuto.

## Mantén tu biblioteca pequeña y viva

Empieza con **tres plantillas** que uses de verdad, no con cincuenta que nadie abre. Cada vez que tengas que corregir el mismo detalle dos veces seguidas, traslada esa corrección directamente a la plantilla original y elimina lo que sobre.

> Un buen flujo repetible reduce el cansancio de decidir cómo preguntar y convierte la revisión humana en el verdadero valor añadido.
