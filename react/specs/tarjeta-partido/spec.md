# Tarjeta de resultado

**Módulo:** react
**Estado:** implementada

## Problema
No se ven los partidos ni quién ganó cada uno.

## Decisiones
- Una tarjeta por partido con fecha, equipos y goles.
- El ganador se destaca en negrita y con el texto "Ganó <equipo>".
- Igualdad: "Empate". Sin goles cargados: "Sin jugar".
- Se muestran todos los partidos de `partidos.json`, debajo de los equipos.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta | saber quién ganó |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Camba Cuá 2 a 1 River | veo la tarjeta | dice "Ganó Camba Cuá FC" |
| CA-2 | HU-1 | River 0 a 1 Mandiyú | veo la tarjeta | dice "Ganó Deportivo Mandiyú" |
| CA-3 | HU-1 | Mandiyú 1 a 1 Boca | veo la tarjeta | dice "Empate" |
| CA-4 | HU-1 | Sportivo vs Curupay sin goles | veo la tarjeta | dice "Sin jugar" |

## Fuera de alcance
- Filtros, orden, tabla de posiciones y carga de resultados.
