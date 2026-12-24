---
title: "Trabajo con archivos, datos y tablas"
order: 4
duration: "25 min"
summary: "Convierte notas desordenadas, informes extensos y hojas de datos en tablas limpias, resúmenes comparativos y listas accionables sin errores silenciosos."
objective: "Preparar archivos y fragmentos de datos para que el modelo los transforme de forma fiel, detectando duplicados, huecos e inconsistencias."
level: "Intermedio"
module: "Módulo 2 · Ejecución real"
draft: false
promptExample: |
  Analiza los registros CSV que pegaré al final y devuélveme tres bloques:

  1. Tabla Markdown normalizada con las columnas: Fecha | Categoría | Importe | Incidencia.
     - Convierte fechas al formato AAAA-MM-DD.
     - Unifica categorías a: Software, Formación, Viajes, Otros.
     - No elimines filas ni redondees importes.
  2. Lista de filas incompletas, duplicadas o ambiguas (indicando número de línea).
  3. Preguntas necesarias antes de calcular totales o tomar decisiones.

  Datos:
  [Pega aquí una muestra o archivo CSV]
checklist:
  - "Definí las columnas exactas y las reglas de formato antes de pedir el resultado."
  - "Exigí reportar filas ambiguas, vacías o duplicadas en un bloque aparte."
  - "No delegué sumas definitivas ni cruces críticos sin comprobarlos en hoja de cálculo o script."
  - "Probé primero con una muestra de 10-15 filas antes de procesar el archivo completo."
---

Una de las aplicaciones más rentables de la IA es limpiar y estructurar información que antes consumía horas de trabajo manual: actas de reunión, listados de incidencias, tablas de clientes o exportaciones CSV imperfectas.

## Prepara los datos antes de pegarlos

Un minuto de limpieza previa evita la mayoría de los fallos:

- **Elimina ruido irrelevante**: cabeceras repetidas, pies de página legales o firmas de correo que consumen ventana de contexto.
- **Usa delimitadores claros**: rodea el documento o la tabla con etiquetas simples (`<datos>...</datos>`) o bloques de código para separar instrucciones de contenido.
- **Anonimiza campos sensibles**: sustituye nombres reales, correos o identificadores por códigos (`Cliente_01`, `Cliente_02`) si no son necesarios para la transformación.

## Prueba con una muestra antes de escalar

Nunca lances un archivo de trescientas filas con una instrucción nueva. Sigue este orden:

1. Pega las **primeras 10 filas**, incluyendo a propósito algún caso raro (celda vacía, fecha rara, texto muy largo).
2. Comprueba que el modelo respeta columnas, tipos de dato y criterios de agrupación.
3. Solo cuando la salida sea exacta, repite el mismo prompt sobre el bloque completo o pide un script/fórmula para aplicarlo de forma determinista.

## Cuándo pedir una fórmula o script en lugar del resultado

Si tienes que sumar quinientas facturas o cruzar dos hojas grandes, **no le pidas al modelo el total escrito a mano**: un modelo de texto puede saltarse filas sin avisar.

| Necesidad | Mejor petición |
| --- | --- |
| Limpiar redacción o categorizar 20 notas | Pedir la tabla Markdown directamente. |
| Sumar, agrupar o filtrar cientos de filas | Pedir una fórmula de Excel/Sheets o un script sencillo. |
| Detectar contradicciones entre 2 informes | Pedir una tabla de diferencias citando la frase exacta de cada fuente. |

## Controles básicos de integridad

Siempre incluye estas tres verificaciones al trabajar con tablas:

- **Conteo de filas**: pregunta cuántas filas entraron y cuántas salieron.
- **Columna de incidencia**: obliga a marcar dudas en lugar de adivinar.
- **Conservación de texto literal**: pide copiar identificadores y números tal como aparecen, sin reformatear decimales ni inventar categorías.

> Si un dato puede verificarse con una fórmula de tres caracteres, deja que la fórmula calcule y deja que la IA explique o estructure.
