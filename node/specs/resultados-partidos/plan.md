# Plan: Resultados y partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `node/src/app.ts`

## Enfoque
- Dos handlers sobre el fixture en memoria.
- Funciones chicas para validar goles y buscar el partido.

## Estándares que aplican
- Handler de máximo 15 líneas, función de máximo 20, sin `any`, errores `{ "error": "..." }`.

## Riesgos y casos borde
- Body ausente, goles no enteros, partido fuera del fixture, equipo inexistente.
