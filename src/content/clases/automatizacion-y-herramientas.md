---
title: "Automatización y conexión con herramientas"
order: 11
duration: "25 min"
summary: "Pasa del copiar-pegar a flujos conectados mediante APIs, webhooks o MCP, decidiendo qué pasos automatizar y dónde mantener aprobación humana."
objective: "Diseñar una automatización sencilla y segura con entradas validadas, salidas estructuradas, manejo de errores y control humano en acciones críticas."
level: "Avanzado"
module: "Módulo 4 · Especialización y sistemas"
draft: false
promptExample: |
  Quiero diseñar un flujo automatizado sencillo para esta tarea:
  {{descripcion_de_la_tarea}}

  Herramientas que ya uso:
  {{herramientas_ej_correo_sheets_notion_slack}}

  Propón un diseño mínimo en 4 bloques:
  1. Qué pasos conviene hacer con reglas exactas (sin IA) y en qué único paso aporta valor el modelo.
  2. Esquema JSON estricto para la salida del modelo (solo campos necesarios).
  3. Qué debe ocurrir si la respuesta falla, viene incompleta o devuelve baja confianza.
  4. Dónde colocar una revisión humana obligatoria antes de ejecutar acciones externas.

  No recomiendes servicios complejos si puede resolverse con una integración simple.
checklist:
  - "Reservé la IA únicamente para el paso ambiguo y usé reglas deterministas en el resto."
  - "Configuré claves de API en variables de servidor o secretos, nunca en código cliente ni repositorios."
  - "Añadí manejo de errores y respaldo cuando la llamada falle o supere el límite de cuota."
  - "Mantengo aprobación humana antes de enviar correos, publicar cambios o borrar datos."
---

Copiar y pegar entre pestañas es perfecto para validar una idea. Cuando esa misma tarea se repite decenas de veces por semana, conectar el modelo con tus herramientas mediante **APIs, webhooks o protocolos como MCP** elimina fricción mecánica.

## No automatices el caos

Antes de conectar nada, asegúrate de haber estabilizado el prompt de forma manual (Clases 05 y 10). Automatizar una instrucción frágil solo consigue generar errores más rápido y a mayor escala.

## Separa pasos deterministas de pasos con IA

| Paso del flujo | Mejor mecanismo |
| --- | --- |
| Recibir un correo o fila nueva | Webhook / disparador normal |
| Extraer categoría, resumen y prioridad | Modelo rápido con **salida JSON estructurada** |
| Validar campos obligatorios e importes | Código o regla exacta (sin IA) |
| Enviar respuesta a un cliente o emitir un pago | **Aprobación humana** antes de confirmar |

## Tres salvaguardas obligatorias en producción

1. **Esquema estricto de salida**: exige JSON con campos fijos y valida el resultado en tu código antes de pasarlo a la siguiente herramienta.
2. **Límites y reintentos**: fija límites de longitud, controla errores `429` o timeouts y registra qué ocurrió si la llamada falla en vez de silenciar el fallo.
3. **Humano en el bucle para acciones irreversibles**: deja que el flujo prepare borradores, etiquetas o tareas en revisión; nunca permitas borrar registros, transferir dinero o enviar comunicaciones masivas sin confirmación.

## Gestión básica de credenciales

Las claves de acceso (API keys, tokens OAuth, secretos de webhook) deben vivir exclusivamente en las variables secretas del servidor o del proveedor de automatización. Si un servicio no permite ocultar secretos, no hagas la llamada directamente desde el navegador.

> La mejor automatización con IA no es la más autónoma, sino la más predecible: deja la rutina a las reglas, el lenguaje al modelo y la decisión final a las personas.
