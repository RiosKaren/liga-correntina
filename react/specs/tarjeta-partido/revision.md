# Revisión: Tarjeta de resultado

- HU-1 cumplida: E2E `HU-1 cada partido se ve en una tarjeta…` (12 tarjetas y el ganador del partido 1).
- CA-1 a CA-4 cumplidos, con tests `CA-n` en `TarjetaPartido.test.tsx`; los de CA-2, 3 y 4 no usan los equipos del "Dado".
- T1 a T5 marcadas. Sin historial de git no se pudo verificar que T3 la marcara la persona antes del E2E.
- Sin test: negrita del ganador, fecha y goles visibles, posición debajo de equipos, id sin nombre y un solo gol `null`.
- Incumple "un archivo de código por tarea": `TarjetaPartido.tsx`, `App.tsx` y `estilos.css` (el plan lo declara).
- Menores: "Empate" y "Sin jugar" sin constante; chequeo de `null` duplicado. Sin código solo para tests ni cambios fuera de alcance.
- Datos: nombres de clubes reales (vienen del repo), contra `general.md`.
