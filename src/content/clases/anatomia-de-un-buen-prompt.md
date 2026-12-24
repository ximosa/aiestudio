---
title: "Anatomía de un buen prompt"
order: 2
duration: "20 min"
summary: "Estructura tus peticiones con cuatro bloques claros —rol, contexto, tarea y restricciones— para obtener resultados útiles al primer intento."
objective: "Convertir instrucciones vagas en prompts precisos y verificables con un formato de salida exacto y criterios de calidad explícitos."
level: "Inicial"
module: "Módulo 1 · Bases prácticas"
draft: false
promptExample: |
  Actúa como editor técnico de documentación interna.

  Contexto:
  Nuestro equipo de soporte (12 personas, perfil no técnico) acaba de recibir un cambio en el proceso de reembolsos. Tienen 2 minutos para leer el aviso antes de su turno.

  Tarea:
  Redacta una nota interna explicando qué cambia y qué deben hacer ante la solicitud de un cliente.

  Formato de salida:
  1. Resumen en 2 líneas.
  2. Lista numerada con los pasos exactos (máximo 5 pasos).
  3. Sección "Excepciones" con un ejemplo concreto.

  Restricciones:
  - Máximo 220 palabras.
  - Español claro, sin anglicismos innecesarios.
  - No inventes plazos ni importes que no aparezcan en mis notas.

  Notas base:
  [Pega aquí tus notas sin editar]
checklist:
  - "Definí la audiencia y el objetivo real, no solo el tema general."
  - "Especifiqué un formato de salida concreto (tabla, lista, secciones o JSON)."
  - "Añadí al menos dos restricciones verificables (longitud, tono, qué evitar)."
  - "Evité pedir cinco cosas distintas dentro de una sola frase ambigua."
---

Un prompt largo no es necesariamente un buen prompt. La diferencia entre una respuesta genérica y un borrador casi definitivo está en la **claridad estructural**: decir qué necesitas, para quién es, qué forma debe tener y qué no debe hacer.

## Los cuatro bloques que funcionan siempre

| Bloque | Pregunta que responde | Ejemplo útil |
| --- | --- | --- |
| **Rol o perspectiva** | ¿Desde qué criterio debe evaluar? | «Revisor editorial para lectores principiantes» |
| **Contexto** | ¿Qué situación y audiencia importan? | «Correo para clientes que ya pagaron y no recibieron factura» |
| **Tarea y formato** | ¿Qué entregable exacto esperas? | «Tres opciones de asunto y un cuerpo en dos párrafos» |
| **Restricciones** | ¿Qué límites debe respetar? | «Sin excusas vagas, máximo 120 palabras, tono sereno» |

No hace falta usar etiquetas rígidas en cada mensaje cotidiano, pero si el resultado importa, cubrir esos cuatro puntos elimina el noventa por ciento de las ambigüedades.

## De prompt vago a prompt eficaz

**Versión débil:**

```text
Escríbeme un correo para avisar de un retraso en el proyecto.
```

Esta instrucción obliga al modelo a adivinar quién envía el mensaje, cuánto dura el retraso, si es un cliente nuevo o interno y qué grado de responsabilidad asumir.

**Versión eficaz:**

```text
Redacta un correo breve para un cliente recurrente informando de un retraso de 4 días hábiles en la entrega del informe mensual.
Causa real: un retraso en la validación de datos del proveedor externo.
Solución: enviaremos un avance con los indicadores principales el martes a las 12:00 y la versión final el viernes.
Tono directo y profesional, sin frases de relleno como "espero que estés bien". Máximo 110 palabras.
```

## El truco de mayor retorno: incluir un ejemplo

Cuando el estilo o la estructura son difíciles de describir con palabras, pega un único ejemplo breve («few-shot»). Mostrar **cómo** quieres que suene o cómo debe verse una fila concreta supera a cuatro líneas de adjetivos abstractos como «moderno», «cercano» o «profesional».

## Señales de que tu prompt necesita ajuste

- La respuesta sirve para cualquier empresa del mundo y no menciona tus detalles.
- Recibes cinco párrafos de introducción antes de llegar a la respuesta real.
- Mezcla formatos distintos y te obliga a editar más que si lo hubieras escrito tú.

> Si un compañero inteligente no pudiera cumplir tu encargo sin hacerte dos preguntas previas, el modelo tampoco podrá. Añade esas dos respuestas desde el principio.
