---
title: "Trabajo multimodal: imágenes, capturas, audio y PDF"
order: 9
duration: "20 min"
summary: "Aprovecha modelos capaces de leer capturas de pantalla, gráficos, documentos escaneados y grabaciones de audio sin perder precisión ni detalle."
objective: "Formular instrucciones precisas para entradas no textuales, validando texto extraído, relaciones visuales y marcas de tiempo en audio."
level: "Intermedio"
module: "Módulo 4 · Especialización y sistemas"
draft: false
promptExample: |
  Analiza la captura de pantalla adjunta de nuestra interfaz.
  No propongas rediseños generales todavía.

  Devuélveme una tabla con estas columnas:
  Elemento visible | Problema concreto (legibilidad, alineación, contraste o jerarquía) | Cambio mínimo sugerido.

  Reglas:
  - Cita literalmente cualquier texto que leas en la imagen; si algo se ve borroso o cortado, marca "Ilegible".
  - Prioriza primero los fallos que impiden entender o pulsar una acción.
  - Máximo 6 hallazgos ordenados por impacto.
checklist:
  - "Subí la imagen o PDF con resolución suficiente y recortado al área relevante."
  - "Comprobé manualmente cifras, etiquetas y textos pequeños extraídos de capturas o gráficos."
  - "En audios o transcripciones, pedí marcar dudas de transcripción y marcas de tiempo."
  - "Verifiqué que el archivo no incluya datos personales ni información privada en segundo plano."
---

Muchas tareas cotidianas no nacen en un texto plano: empiezan en una captura con un fallo visual, una foto de pizarra, un gráfico en PDF o una nota de voz de diez minutos. Los modelos multimodales resuelven muy bien ese primer salto de interpretación si les dices **exactamente qué mirar**.

## Qué funciona mejor según el tipo de archivo

| Entrada | Uso más eficaz | Riesgo a vigilar |
| --- | --- | --- |
| **Capturas de UI o error** | Detectar contraste, desbordes, estados rotos y extraer mensajes literales. | Puede pasar por alto elementos muy pequeños si la captura es gigante. |
| **Gráficos y tablas en imagen** | Resumir tendencias y señalar anomalías o ejes confusos. | Nunca des por exacto un decimal leído de una barra sin confirmar el dato numérico original. |
| **PDFs escaneados / formularios** | Pasar bloques a texto o tabla estructurada. | Errores de OCR en ceros/oes, comas decimales o celdas fusionadas. |
| **Audio y reuniones** | Transcribir, listar decisiones y detectar preguntas abiertas. | Confusión de hablantes o nombres propios poco frecuentes. |

## Tres trucos para mejorar la lectura visual

1. **Recorta antes de enviar**: una captura limpia de la zona que importa produce diagnósticos mucho más exactos que una pantalla entera con pestañas y notificaciones.
2. **Obliga a transcribir antes de opinar**: en gráficos, facturas o errores visuales, pide primero «lee y lista los valores visibles» y después «analízalos».
3. **Permite declarar incertidumbre**: añade siempre «si una cifra o palabra no se lee con nitidez, escribe Ilegible en lugar de adivinar».

## Revisión de privacidad en archivos multimedia

En capturas y fotos suelen colarse datos sin querer: pestañas abiertas, correos en la barra lateral, matrículas, nombres en videollamadas o tokens en una terminal. Revisa los bordes del archivo antes de adjuntarlo.

> En multimodal, la regla es sencilla: recorta el ruido visual, pide primero lo observable y solo después el análisis o la propuesta.
