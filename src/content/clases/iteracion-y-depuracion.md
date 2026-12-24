---
title: "Iteración y depuración con IA"
order: 3
duration: "20 min"
summary: "Aprende a diagnosticar por qué una respuesta no convence y a corregirla en dos o tres pasos precisos en lugar de empezar de cero sin rumbo."
objective: "Aplicar un ciclo corto de evaluación y corrección dirigida para mejorar textos, planes o código sin perder los aciertos previos."
level: "Inicial"
module: "Módulo 2 · Ejecución real"
draft: false
promptExample: |
  Mantén intacta la estructura y el tono del primer párrafo de tu versión anterior.
  Corrige solo estos tres puntos:
  1. Elimina generalidades en el punto 2 y sustitúyelas por acciones medibles.
  2. Acorta las frases que superen 25 palabras.
  3. Añade un caso límite que falte en la sección de riesgos.

  Al terminar, enumera exactamente qué cambiaste en 3 líneas.
checklist:
  - "Indiqué qué partes conservar para no perder lo que ya estaba bien."
  - "Señalé fallos concretos en lugar de decir solo 'mejóralo' o 'hazlo más claro'."
  - "Limitado cada vuelta de iteración a 2 o 3 cambios precisos."
  - "Abrí un chat nuevo cuando el hilo se volvió largo o empezó a contradecirse."
---

Pocos entregables valiosos salen perfectos al primer prompt. La verdadera ventaja aparece en la **segunda y tercera vuelta**, siempre que corrijas con precisión en vez de pedir mejoras vagas.

## Por qué «mejóralo» empeora las cosas

Cuando respondes «hazlo más profesional» o «no me convence, repítelo», el modelo reescribe todo desde cero: cambia partes que ya funcionaban, alarga el texto y suele acercarse al promedio genérico.

Sustituye las quejas generales por feedback quirúrgico:

| Feedback vago | Feedback accionable |
| --- | --- |
| «Suena robótico» | «Quita adjetivos enfáticos y usa verbos activos en frases cortas» |
| «Le falta profundidad» | «Incluye dos riesgos operativos reales y cómo mitigarlos con poco presupuesto» |
| «Es demasiado largo» | «Reduce el texto un 40% manteniendo todas las cifras y el cierre» |
| «No entiendo este error» | «Explica la causa probable en 2 líneas y propón una comprobación antes de cambiar código» |

## El ciclo de 3 pasos para depurar cualquier salida

1. **Diagnostica primero**: pide al modelo que critique su propia respuesta según criterios concretos («señala 3 afirmaciones vagas o supuestos no demostrados»).
2. **Congela lo bueno**: di explícitamente qué no debe tocarse en la siguiente versión.
3. **Aplica un delta claro**: solicita una sola categoría de cambios por turno (estructura primero, contenido después, estilo al final).

## Cuándo aplicar esto a errores técnicos

Al depurar código, fórmulas o procesos que fallan, evita pegar únicamente «no funciona». Comparte tres piezas mínimas:

- **Qué esperabas que ocurriera.**
- **Qué ocurrió realmente** (mensaje de error literal, salida obtenida o captura descrita).
- **Qué ya probaste** para que el modelo no te sugiera lo mismo dos veces.

## Cuándo reiniciar la conversación

Si llevas más de seis correcciones contradictorias y el modelo vuelve a introducir errores ya resueltos, **no insistas en ese hilo**. Pide un resumen del estado actual y las restricciones acordadas, copia ese bloque y pégalo como primer mensaje en una sesión limpia.

> Iterar no es negociar con una máquina hasta cansarse: es refinar el criterio paso a paso y conservar el control de lo que ya funciona.
