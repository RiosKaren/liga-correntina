# Plan: Tarjeta de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx` (más el montaje en `App.tsx`, que pide el README, y el borde de la tarjeta en `estilos.css`)

## Enfoque
- El componente recibe `partido` y `equipos` por props.
- Funciones puras para el nombre del equipo y el texto del resultado.

## Estándares que aplican
- Componente funcional, máximo 50 líneas, `key` por `id`, `import type`.

## Riesgos y casos borde
- Goles en `null`, empate, id de equipo sin nombre.
