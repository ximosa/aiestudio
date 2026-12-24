---
title: "Salidas estructuradas y contratos de datos"
order: 16
duration: "20 min"
summary: "Convierte respuestas libres en JSON fiable que tu código, automatización o base de datos pueda leer sin errores de formato ni campos inventados."
objective: "Definir esquemas de datos mínimos, restringir valores con enumeraciones y validar toda salida generada por IA antes de guardarla o ejecutarla."
level: "Avanzado"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Extrae los datos estructurados de la solicitud dentro de <mensaje> siguiendo exactamente este contrato JSON:
  {
    "categoria": "facturacion" | "soporte_tecnico" | "comercial" | "otra",
    "prioridad": "baja" | "media" | "alta",
    "resumen_corto": "string (máximo 18 palabras)",
    "requiere_revision_humana": true | false,
    "datos_faltantes": ["string"]
  }

  Reglas:
  - Devuelve únicamente JSON válido, sin bloques de explicación ni texto adicional.
  - Si un dato es ambiguo o no aparece, marca requiere_revision_humana en true y añádelo en datos_faltantes.
  - No inventes correos, fechas ni importes.

  <mensaje>
  {{texto_de_entrada}}
  </mensaje>
checklist:
  - "Definí un esquema pequeño solo con los campos que realmente consume mi aplicación o flujo."
  - "Restringí clasificaciones a valores cerrados (enum) en lugar de texto libre."
  - "Incluí un campo explícito para dudas o datos faltantes (null o requiere_revision_humana)."
  - "Valido el JSON en código (por ejemplo con Zod o JSON Schema) y contemplo qué hacer si falla."
---

Cuando una IA escribe solo para personas, una ligera variación de redacción no importa. Cuando su salida alimenta una hoja de cálculo, un CRM o una API, **un campo mal nombrado rompe todo el proceso**.

## Texto libre frente a contrato de datos

| Necesidad | Qué usar |
| --- | --- |
| Leer un borrador o explicación | Texto normal o Markdown. |
| Alimentar una interfaz, tabla o base de datos | **Salida estructurada con esquema JSON nativo** (cuando el SDK/API lo soporte) + validación posterior. |

## Cinco reglas para diseñar buenos esquemas

1. **Prefiere campos planos y pequeños**: cuanto más anidado y enorme sea el objeto, mayor es la probabilidad de errores u omisiones.
2. **Usa listas cerradas (`enum`)**: en categorías, estados o prioridades, define valores exactos (`"alta" | "media" | "baja"`) en lugar de strings abiertos.
3. **Permite valores vacíos honestos**: si un campo puede faltar en el mundo real, decláralo opcional o `nullable` y di explícitamente qué hacer cuando no consta.
4. **Describe qué significa cada campo**: una frase clara en `description` dentro del esquema suele mejorar la precisión más que repetir reglas largas en el prompt.
5. **Incluye trazabilidad breve**: un campo como `motivo` o `evidencia` facilita depurar cuando el modelo clasifica algo raro.

## Nunca confíes solo en el prompt para validar

Incluso cuando usas *structured outputs* nativos:

- **Valida siempre en servidor** con una librería de esquemas o comprobaciones explícitas de tipo y rango.
- **No ejecutes valores sin comprobar**: si el modelo devuelve un nombre de acción, URL o ID, contrástalo contra tu lista permitida antes de actuar.
- **Prepara una ruta segura de fallo**: si tras un reintento el JSON sigue siendo inválido, envía el registro a revisión manual en vez de guardar basura silenciosamente.

> Trata la salida de un modelo como cualquier entrada externa no confiable: define el contrato, valídalo en código y decide qué ocurre cuando falta información.
