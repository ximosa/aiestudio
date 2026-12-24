---
title: "Proyectos guía de principio a fin"
order: 23
duration: "30 min"
summary: "Tres casos integradores completos que conectan todo el manual: triaje de soporte con JSON, informe ejecutivo con fuentes y mejora de código con agente."
objective: "Ejecutar un proyecto completo combinando contexto limpio, estructura, verificación, evaluación y seguridad según el tipo de tarea."
level: "Intermedio"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Voy a ejecutar un proyecto real aplicando este flujo de 4 pasos:
  - Proyecto: {{elige_triaje_informe_o_codigo}}
  - Entradas reales disponibles: {{describe_tus_archivos_o_datos_anonimizados}}
  - Resultado esperado: {{entregable_concreto}}

  Antes de empezar:
  1. Dime qué dato sensible debería anonimizar o quitar.
  2. Propón el paso más simple que pueda probar en menos de 10 minutos.
  3. Define 3 criterios concretos para decidir si la prueba pasó.
  4. Indica qué comprobación humana haré antes de usarlo en real.
checklist:
  - "Elegí un caso real pequeño y anonimizado para completar el recorrido entero sin atajos."
  - "Apliqué la arquitectura más sencilla posible antes de añadir automatización o agentes."
  - "Probé al menos 3 casos distintos (uno normal, uno incompleto y uno difícil)."
  - "Documenté el prompt final y las comprobaciones humanas para poder repetirlo la próxima vez."
---

Saber teoría sirve de poco si no la integras en un flujo real. Esta clase de cierre reúne **tres proyectos completos** que puedes completar en una tarde aplicando las herramientas de todo el manual.

## Proyecto 1: Triaje automático de consultas de soporte

*Integra las clases 02, 04, 06, 10, 11 y 16.*

1. **Prepara 10 mensajes reales anonimizados** (quita nombres, correos y teléfonos).
2. **Define un contrato JSON pequeño**: `categoria` (enum), `prioridad`, `resumen_corto`, `requiere_revision_humana` y `datos_faltantes`.
3. **Elige un modelo ligero/rápido**: es clasificación y extracción simple, no necesita razonamiento profundo.
4. **Evalúa los 10 casos** (incluyendo 2 mensajes vagos): verifica que no invente datos y marque revisión humana cuando falte información.
5. **Solo al final** conecta la salida validada a tu hoja de cálculo o gestor de tickets, dejando el envío de respuesta final en manos de una persona.

## Proyecto 2: Informe semanal con fuentes verificadas

*Integra las clases 01, 05, 08, 14 y 19.*

1. **Reúne un paquete limpio de entradas** (notas de la semana, métricas clave y enlaces primarios).
2. **Crea una plantilla reutilizable** con variables `{{periodo}}`, `{{objetivos}}` y `{{fuentes}}`.
3. **Exige citas por identificador** (`[F1]`, `[F2]`) y una sección obligatoria titulada *«Datos pendientes de confirmar»*.
4. **Revisión de 3 minutos**: abre las fuentes de cada cifra importante y recorta cualquier frase de relleno.
5. **Guarda la versión aprobada** como estándar del equipo.

## Proyecto 3: Mejora segura de una web o app con agente IA

*Integra las clases 03, 07, 13, 14 y 22.*

1. **Asegura un punto limpio en Git** antes de abrir el agente.
2. **Revisa o crea el archivo de contexto (`AGENTS.md`)** con stack, estructura y comandos reales de prueba.
3. **Redacta el encargo desde el [Creador de prompts](/creador-prompts)** usando el formato *Código para agente IA*: define rutas permitidas, qué NO tocar y 3 criterios de aceptación.
4. **Pide un plan breve antes de editar** y apruébalo si mantiene el cambio mínimo.
5. **Verifica con pruebas reales** (`lint`, `test`, `build`), inspecciona el `git diff` completo y comprueba la pantalla en móvil y escritorio.

## Tu siguiente paso tras terminar el manual

No intentes implantar las 23 clases a la vez el lunes por la mañana. Quédate con **un solo flujo semanal** que hoy te quite tiempo, conviértelo en plantilla con su lista de verificación y mídelo durante dos semanas. Cuando sea fiable, pasa al siguiente.

> Un manual de IA solo es «perfecto» cuando deja de ser lectura y se convierte en tres plantillas reales que te ahorran trabajo cada semana.
