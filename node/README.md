# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Resultados y partidos

- `POST /partidos` carga el resultado de un partido del fixture (201, 400 o 404).
- `GET /equipos/{id}/partidos` devuelve los partidos del equipo (200 o 404).

```bash
curl -X POST localhost:3000/partidos -H "Content-Type: application/json" -d '{"fecha":3,"local":"camba-cua","visitante":"mandiyu","golesLocal":2,"golesVisitante":0}'
curl localhost:3000/equipos/camba-cua/partidos
```
