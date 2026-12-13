# Resultados y partidos

**Módulo:** node
**Estado:** implementada

## Problema
No se puede cargar el resultado de un partido ni consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` recibe `fecha`, `local`, `visitante`, `golesLocal`, `golesVisitante` y carga el resultado de un partido del fixture.
- Responde 201 con el partido. Si ya tenía resultado, se corrige.
- Goles: enteros mayores o iguales a 0; si no, 400. Partido que no está en el fixture: 404.
- `GET /equipos/{id}/partidos` incluye los partidos sin jugar. Equipo inexistente: 404.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador | cargar el resultado de un partido | registrar lo que pasó |
| HU-2 | hincha | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Camba Cuá vs Mandiyú (fecha 3) sin jugar | cargo 2 a 0 | 201 con el partido 9 y sus goles |
| CA-2 | HU-1 | el mismo partido | cargo -1 goles | 400 con `error` |
| CA-3 | HU-2 | el equipo `alvear` | pido sus partidos | 200 con los partidos 3, 7 y 11 |
| CA-4 | HU-2 | el equipo `huracan`, que no existe | pido sus partidos | 404 con `error` |

## Fuera de alcance
- Persistencia en disco, autenticación, crear partidos nuevos y tabla de posiciones.
