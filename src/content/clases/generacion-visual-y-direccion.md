---
title: "Generación visual y dirección creativa con IA"
order: 18
duration: "20 min"
summary: "Obtén imágenes coherentes y útiles evitando el aspecto genérico: especifica sujeto, encuadre, iluminación, paleta y criterios de uso o licencia."
objective: "Redactar briefs visuales claros que mantengan coherencia estética en toda una serie de piezas e iterar cambios concretos sobre una base."
level: "Intermedio"
module: "Módulo 5 · Arquitectura y adopción"
draft: false
promptExample: |
  Necesito una imagen editorial para acompañar: {{titulo_o_uso_de_la_pieza}}.

  Brief visual:
  - Sujeto principal: {{objeto_o_escena_concreta}}
  - Entorno y superficies: {{materiales_y_fondo_neutro}}
  - Encuadre y proporción: {{ej_16_9_cenital_o_plano_medio}}
  - Iluminación: {{ej_luz_natural_lateral_suave_de_mañana}}
  - Paleta cromática: {{2_o_3_colores_sobrios}}
  - Estilo: {{fotografia_documental_o_ilustracion_tecnica_limpia}}

  Evitar explícitamente:
  - Texto incrustado, logotipos inventados, brillos neón, deformaciones de manos u objetos y fondos sobrecargados.
checklist:
  - "Definí proporción exacta (16:9, 4:3, 1:1 o 3:4) acorde al espacio real donde se publicará."
  - "Describí luz, encuadre y materiales concretos en lugar de adjetivos vacíos como 'espectacular' o '8k'."
  - "Revisé la imagen a tamaño real buscando texto raro, artefactos en bordes o incoherencias físicas."
  - "Comprobé las condiciones de uso comercial y evité imitar marcas o estilos protegidos de terceros."
---

Generar una imagen llamativa lleva diez segundos; generar **una imagen útil, sobria y coherente con tu marca** requiere pensar como director de arte y dejar atrás las palabras de relleno.

## Qué sí guía al modelo visual (y qué es ruido)

| Útil y concreto | Ruido genérico que conviene evitar |
| --- | --- |
| «Plano cenital sobre mesa de piedra gris claro, luz lateral suave de mañana» | «Obra maestra, increíble, ultra detallado, 8k, tendencia en redes» |
| «Paleta limitada: blanco roto, grafito y un toque de azul profundo» | «Colores vibrantes mágicos» |
| «Fotografía documental limpia con profundidad de campo moderada» | Mezclar cinco estilos contradictorios en la misma frase |

## Cómo mantener coherencia entre varias imágenes

Si necesitas una serie de portadas, fichas o ilustraciones que parezcan hechas por el mismo estudio:

1. **Crea un bloque de estilo fijo** (tipo de luz, lente o trazo, paleta, textura del fondo) y reutilízalo idéntico en cada prompt.
2. **Cambia solo el sujeto y la acción** entre una imagen y otra.
3. **Usa una imagen aprobada como referencia** cuando la herramienta lo permita para mantener materiales y tono consistentes.

## Revisión obligatoria antes de publicar

- **Texto dentro de la imagen**: si necesitas rótulos o títulos exactos, suele quedar mejor generar la escena limpia y añadir la tipografía después en HTML/CSS o tu editor.
- **Detalles finos**: amplía esquinas, manos, reflejos, simetrías y objetos pequeños.
- **Derechos, marcas y atribución**: revisa los términos del proveedor que usaste, evita reproducir logotipos ajenos o rostros de personas reales sin permiso y añade texto alternativo (`alt`) descriptivo para accesibilidad.

> Una buena dirección visual con IA no consiste en pedir más adornos, sino en decidir qué **quitar** para que la pieza tenga intención y calma.
