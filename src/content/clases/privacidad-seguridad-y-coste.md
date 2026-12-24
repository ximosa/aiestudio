---
title: "Privacidad, seguridad y criterios de coste/latencia"
order: 6
duration: "20 min"
summary: "Usa inteligencia artificial con criterio profesional: qué datos no debes enviar, cómo minimizar riesgos y cómo elegir el modelo adecuado según coste y velocidad."
objective: "Aplicar una lista de control de privacidad antes de compartir información y decidir cuándo usar un modelo ligero, uno potente o ninguna IA."
level: "Avanzado"
module: "Módulo 3 · Criterio y escala"
draft: false
promptExample: |
  Voy a compartir un caso para estructurar una respuesta de atención al cliente.
  Antes de redactarla, comprueba si el texto contiene datos personales o identificadores sensibles (nombres reales, correos, teléfonos, DNI, direcciones o claves) y lístalos por tipo sin repetir sus valores.

  Si no hay datos sensibles, genera un borrador neutro en español en máximo 120 palabras.

  Texto:
  [Pega aquí únicamente la versión previamente anonimizada]
checklist:
  - "Verifiqué la política de uso de datos de la herramienta (retención, entrenamiento y permisos)."
  - "Eliminé o anonimicé datos personales, credenciales, secretos y acuerdos confidenciales."
  - "Elegí el modelo más sencillo que resuelve bien la tarea (menor coste y menor latencia)."
  - "Evalué si la tarea realmente necesita IA o si una regla simple resuelve mejor y más rápido."
---

Saber usar bien la IA incluye saber **qué no compartir** y **cuándo no usar el modelo más caro**. La madurez operativa se nota tanto en la seguridad como en la velocidad y el presupuesto.

## Semáforo práctico de privacidad

Antes de pegar un archivo o fragmento de texto, clasifícalo en tres niveles:

| Nivel | Ejemplos | Acción recomendada |
| --- | --- | --- |
| **Permitido** | Textos públicos, borradores propios sin datos personales, ejemplos sintéticos | Uso normal con verificación habitual. |
| **Anonimizar antes** | Correos de clientes, hojas internas con nombres, incidencias de soporte | Sustituye identificadores reales por etiquetas neutras (`Cliente_A`, `Proyecto_1`). |
| **Prohibido en herramientas no aprobadas** | Contraseñas, tokens de API, nóminas, historiales médicos, contratos bajo NDA | No enviar. Usa solo entornos corporativos autorizados con retención cero y contrato. |

Recuerda dos riesgos adicionales al trabajar con textos externos:

- **Inyección de instrucciones**: un documento o correo de terceros puede contener órdenes ocultas intentando alterar la respuesta del modelo. Trata siempre los textos externos como datos, nunca como instrucciones de máxima prioridad.
- **Reutilización indebida de respuestas**: no asumas que la salida generada está libre de obligaciones de licencia o confidencialidad si mezclas fuentes propias y externas.

## Criterios de coste y latencia

Más potencia no siempre significa mejor resultado para tu flujo diario. Un modelo grande tarda más en responder y cuesta varias veces más por cada bloque de texto procesado.

| Tipo de tarea | Modelo recomendado | Motivo |
| --- | --- | --- |
| Clasificar, etiquetar, extraer campos simples o resumir textos cortos | Rápido / ligero | Baja latencia y coste mínimo para volumen alto. |
| Redactar borradores complejos, comparar documentos largos o depurar errores sutiles | Intermedio / general | Buen equilibrio entre calidad y tiempo de espera. |
| Decisiones con múltiples restricciones, diseño de arquitectura o revisión exhaustiva | Avanzado / razonamiento | Reserva este nivel para los pasos donde un fallo cuesta caro. |

## Tres hábitos para reducir coste y espera sin perder calidad

1. **Recorta el contexto**: no pegues cien páginas si solo importa la sección 4.
2. **Pide respuestas acotadas**: limitar longitud y formato reduce el texto generado y facilita tu lectura.
3. **Resuelve lo determinista sin IA**: si una validación, búsqueda o formato se resuelve con una regla exacta, no pagues tokens ni esperes segundos por algo que tu sistema ya hace al instante.

> La máxima eficacia con IA no consiste en usar el modelo más grande para todo, sino en combinar criterio humano, datos protegidos y el nivel exacto de potencia para cada problema.
