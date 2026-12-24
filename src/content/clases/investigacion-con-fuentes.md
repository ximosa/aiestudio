---
title: "Investigación con fuentes y contraste de datos"
order: 8
duration: "20 min"
summary: "Usa IA para investigar temas complejos sin caer en citas inventadas: exige fuentes primarias, separa hechos de inferencias y contrasta versiones contradictorias."
objective: "Estructurar investigaciones asistidas por IA donde cada afirmación relevante esté vinculada a una fuente verificable y sea fácil detectar lagunas de información."
level: "Intermedio"
module: "Módulo 4 · Especialización y sistemas"
draft: false
promptExample: |
  Investiga el siguiente tema usando únicamente fuentes verificables y documentación oficial cuando exista:
  {{tema_o_pregunta}}

  Entrega la respuesta en cuatro bloques:
  1. Respuesta breve (máximo 5 líneas) separando hechos confirmados de zonas grises.
  2. Tabla de hallazgos: Afirmación | Fuente exacta o documento | Fecha | Nivel de certeza (alta/media/baja).
  3. Puntos donde distintas fuentes se contradicen o faltan datos actualizados.
  4. Qué debería comprobar yo manualmente en la fuente primaria antes de citar este informe.

  Restricciones:
  - No inventes enlaces, títulos de estudios ni autores.
  - Si no puedes confirmar una fuente concreta, escribe "Fuente no verificada".
checklist:
  - "Abrí y comprobé manualmente al menos las 2 o 3 fuentes principales citadas."
  - "Verifiqué la fecha de cada dato cuando la vigencia importa (precios, leyes, versiones)."
  - "Separé afirmaciones textuales de la fuente frente a resúmenes o deducciones del modelo."
  - "Detecté si faltaban fuentes primarias y no me quedé solo con blogs secundarios."
---

Investigar con IA ahorra mucho tiempo de lectura inicial, pero solo es fiable si conviertes al modelo en un **organizador de evidencia** y no en una enciclopedia ciega.

## Por qué una respuesta bien redactada puede engañarte

Sin reglas explícitas, un modelo mezcla con naturalidad hechos reales, datos desactualizados y enlaces reconstruidos «de memoria». El resultado suena académico, pero un único número inventado invalida todo tu informe.

| Mal enfoque | Enfoque fiable |
| --- | --- |
| «Dame 5 estudios que demuestren X» | «Resume qué evidencia existe a favor y en contra de X e indica qué estudios no pudiste verificar.» |
| Aceptar cualquier URL sin abrirla | Abrir las 2–3 fuentes clave y comprobar que dicen exactamente lo que resume la tabla. |
| Hacer preguntas sesgadas hacia tu hipótesis | Pedir explícitamente la postura contraria y los límites de cada conclusión. |

## Trabajar sobre tu propia documentación

Cuando necesites responder sobre manuales internos, contratos o PDFs extensos, entrega el material primero y prohíbe usar conocimiento externo:

1. **Pide cita literal breve**: solicita que cada respuesta copie entre comillas la frase exacta de tu documento que la respalda.
2. **Pregunta qué NO cubre el texto**: así detectas cláusulas ausentes o excepciones no documentadas.
3. **Divide documentos enormes**: resume por capítulos antes de cruzar conclusiones globales para no perder detalles en el centro del contexto.

## Técnica de contraste rápido en tres pasos

1. **Mapeo inicial**: pide una vista general con los actores, fechas y preguntas abiertas del tema.
2. **Búsqueda de fricción**: solicita «¿qué afirmación de este resumen sería más fácil refutar o podría haber cambiado este año?».
3. **Auditoría humana**: contrasta únicamente las cifras, fechas, nombres y citas literales contra la fuente original.

> Una investigación asistida por IA es buena cuando te deja un mapa claro de fuentes para verificar, no cuando pretende ahorrarte la lectura de la fuente primaria.
