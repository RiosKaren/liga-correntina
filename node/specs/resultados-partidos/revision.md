# Revisión: Resultados y partidos

- HU-1 y HU-2 cumplidas: un solo E2E `HU-1 HU-2 carga un resultado…`, que no verifica el 201 del POST. T4 pide uno por historia y `general.md` uno por tarea (se contradicen).
- CA-1 a CA-4 cumplidos, cada uno con su test `CA-n` en `tests/partidos.test.ts`.
- T1 a T5 marcadas. Sin historial de git no se pudo verificar que T3 la marcara la persona antes del E2E.
- Sin test: 404 de partido fuera del fixture, corrección de un resultado, goles no enteros y body ausente.
- API: un JSON mal formado devuelve el error HTML de Express; `fecha`, `local` y `visitante` no se validan (dan 404, no 400).
- Menores: `export fixture` sin uso externo y mensajes de error sin constante. Sin código solo para tests ni cambios fuera de alcance.
- Datos: hay nombres de clubes reales (vienen del repo), contra `general.md`.
