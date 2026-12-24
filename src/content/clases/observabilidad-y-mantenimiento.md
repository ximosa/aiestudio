---
title: "Mantenimiento y observabilidad en producción"
order: 22
duration: "20 min"
summary: "Qué vigilar cuando un flujo con IA ya está en marcha: cambios al actualizar de modelo, caché de prompts, límites de tasa, costes y fallos silenciosos."
objective: "Establecer un control mínimo y práctico para detectar a tiempo degradaciones de calidad, errores de cuota y subidas inesperadas de gasto."
level: "Avanzado"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Voy a poner en marcha este flujo con IA en uso real:
  {{descripcion_y_volumen_estimado}}

  Define un plan mínimo de observabilidad en 4 puntos:
  1. Las 5 métricas clave que debería vigilar desde el primer día (latencia, tasa de error, coste estimado, etc.).
  2. Qué registros guardar SIN almacenar datos personales innecesarios.
  3. Qué alerta simple debería avisarme de un problema real (y no generar ruido).
  4. Un procedimiento corto de vuelta atrás si una actualización de modelo empeora las salidas.
checklist:
  - "Registré errores técnicos (429, timeouts, JSON inválido) separados de fallos de calidad."
  - "Evité guardar en logs contraseñas, tokens o datos personales completos de usuarios."
  - "Configuré alertas de presupuesto y un límite de peticiones/coste por usuario o por día."
  - "Mantengo mi batería de 5–10 casos de prueba para validar cada cambio de prompt o de modelo."
---

Un flujo con IA no «se termina» el día que funciona en pruebas. A diferencia del código clásico, **puede empezar a fallar en silencio**: no lanza una excepción, pero de repente alarga sus respuestas, omite un campo opcional o sube el coste un 40% tras una actualización.

## Cinco señales mínimas que vigilar

| Métrica | Qué te avisa |
| --- | --- |
| **Tasa de error HTTP / JSON inválido** | Claves caducadas, saturación (`429`), *timeouts* o cambios de formato. |
| **Latencia (mediana y casos lentos)** | Prompts demasiado largos o modelos más pesados de lo necesario. |
| **Tokens de entrada y salida por petición** | Crecimiento silencioso del contexto o respuestas innecesariamente largas. |
| **Corrección manual / feedback humano** | Cuántas veces los usuarios tienen que editar o repetir la generación. |
| **Gasto diario o mensual** | Picos anómalos de uso o bucles en una automatización. |

## Dos palancas rápidas para ahorrar sin perder calidad

- **Caché de contexto o prompts repetidos**: si muchas llamadas comparten las mismas instrucciones largas o el mismo documento base, reutilizarlo evita pagar y esperar por leerlo cada vez.
- **Límites claros de tasa (*rate limits*)**: protege cualquier endpoint público con límite por IP o usuario y un respaldo claro cuando se supere la cuota (`429`).

## Qué hacer antes de cambiar de modelo

1. Ejecuta tu mini-batería de **5–10 casos reales** (Clase 10) en paralelo entre la versión actual y la nueva.
2. Comprueba tanto la calidad como el tiempo de respuesta y el tamaño de salida.
3. Cambia primero en un porcentaje pequeño o durante una semana con seguimiento activo, y conserva la configuración anterior para poder revertir en un minuto.

> En producción, el verdadero enemigo no es el error evidente (que salta en pantalla), sino el **fallo silencioso** que degrada respuestas durante semanas sin que nadie lo note.
