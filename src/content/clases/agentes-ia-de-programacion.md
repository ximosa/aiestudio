---
title: "Uso eficaz de agentes IA de programación"
order: 7
duration: "25 min"
summary: "Aprende a delegar tareas reales de código a un agente IA con alcance claro, archivos permitidos, criterios de aceptación y verificación automática."
objective: "Definir encargos acotados para agentes de programación reduciendo errores de alcance, cambios innecesarios y regresiones antes de revisar el diff."
level: "Avanzado"
module: "Módulo 3 · Criterio y escala"
draft: false
promptExample: |
  Contexto del proyecto:
  - Stack: {{stack_y_versiones}}
  - Arquitectura relevante: {{archivos_o_modulos_relacionados}}

  Objetivo técnico:
  {{que_debe_cambiar_exactamente}}

  Alcance permitido y límites:
  - Solo puedes editar: {{rutas_permitidas}}
  - NO modificar: {{archivos_prohibidos_o_config_global}}
  - No añadas nuevas dependencias salvo que sean imprescindibles (y justifícalo antes).

  Criterios de aceptación:
  1. {{comportamiento_esperado_principal}}
  2. {{caso_borde_1}}
  3. {{caso_borde_2}}

  Forma de trabajo y verificación:
  - Muestra un plan breve antes de editar varios archivos.
  - Al terminar, ejecuta: {{comandos_lint_test_build}}
  - Resume los archivos cambiados, el resultado real de las pruebas y cualquier riesgo pendiente.
checklist:
  - "Acoté la tarea a un objetivo concreto y nombré los archivos que el agente sí puede tocar y los que no."
  - "Definí criterios de aceptación y casos borde antes de pedir la implementación."
  - "Exigí ejecutar lint, tests o build reales y revisé el resultado en lugar de confiar en un 'listo'."
  - "Inspeccioné el diff línea por línea buscando cambios fuera de alcance, dependencias extra o secretos."
---

Un **agente IA de programación** no solo sugiere código en un chat: puede leer tu repositorio, editar varios archivos, instalar paquetes y ejecutar comandos en terminal. Esa autonomía multiplica tu velocidad, pero también multiplica el daño si el encargo es ambiguo.

## Chat tradicional frente a agente de programación

| Situación | Mejor herramienta | Por qué |
| --- | --- | --- |
| Entender una función o pedir un ejemplo aislado | Chat | Rápido, barato y sin riesgo de tocar tu proyecto. |
| Implementar una mejora en 2–5 archivos con pruebas | Agente | Navega el contexto real, edita y verifica el build. |
| Refactorización masiva sin tests | Ninguna todavía | Primero crea pruebas o divide el cambio en pasos pequeños. |
| Decisiones de arquitectura o seguridad crítica | Humano + agente | El agente propone opciones y riesgos; tú decides. |

## Los cuatro pilares de un encargo eficaz

### 1. Define el alcance como un contrato

Dile exactamente qué archivos pertenecen a la tarea y qué partes son intocables (CI/CD, configuraciones globales, esquemas de base de datos o rutas ajenas). Sin límites explícitos, los agentes tienden a «aprovechar» para reformatear archivos que no pediste tocar.

### 2. Expresa criterios de aceptación comprobables

Sustituye frases vagas por comportamientos observables:

| Encargo ambiguo | Encargo verificable |
| --- | --- |
| «Arregla el buscador» | «Al escribir 2+ caracteres filtra por título ignorando tildes y mayúsculas; si no hay resultados muestra un mensaje claro sin romper la paginación.» |
| «Hazlo más rápido» | «Reduce el bundle inicial o evita consultas duplicadas al cambiar de pestaña y mide antes/después.» |
| «Añade tests» | «Cubre lista vacía, coincidencia exacta y error de red usando el runner ya instalado en el proyecto.» |

### 3. Divide antes de delegar

Una tarea que tarda 10 minutos en describir suele ser demasiado grande para un solo turno. Sepárala en hitos cortos:

1. **Diagnóstico / plan**: pide que lea los archivos implicados y proponga el cambio mínimo.
2. **Implementación**: aprueba el plan y deja que aplique los cambios.
3. **Verificación**: exige ejecutar los comandos reales (`lint`, `test`, `build`).
4. **Revisión**: lee el `git diff` completo antes de hacer commit.

### 4. Trata las pruebas como la fuente de verdad

Nunca cierres una tarea porque el agente diga «todo funciona». Pide la salida real de los comandos de verificación y comprueba manualmente el flujo principal en pantalla (especialmente estados vacíos, errores y vista móvil).

## Errores frecuentes al trabajar con agentes

- **Permitir cambios sin rama limpia**: trabaja siempre sobre un estado guardado en Git para poder revertir en segundos si el enfoque falla.
- **Acumular cinco bugs en el mismo hilo**: si la conversación se llena de parches contradictorios, abre una sesión nueva con un resumen exacto del estado actual.
- **Aceptar dependencias innecesarias**: pregunta siempre si la funcionalidad puede resolverse con lo que ya está instalado antes de añadir un paquete nuevo.
- **Confiar en claves o datos sensibles**: nunca pegues `.env`, tokens ni credenciales reales dentro del prompt.

> Puedes generar encargos estructurados como este en segundos desde el [Creador de prompts](/creador-prompts) seleccionando el formato **Código para agente IA**.
