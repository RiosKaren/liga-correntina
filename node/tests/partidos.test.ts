import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const resultado = { fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: 2, golesVisitante: 0 }

describe('POST /partidos', () => {
  it('CA-1 carga el resultado de un partido sin jugar', async () => {
    const res = await request(app).post('/partidos').send(resultado)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 9, ...resultado })
  })

  it('CA-2 rechaza goles negativos', async () => {
    const res = await request(app).post('/partidos').send({ ...resultado, golesLocal: -1 })

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('error')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3 devuelve los partidos del equipo', async () => {
    const res = await request(app).get('/equipos/alvear/partidos')

    expect(res.status).toBe(200)
    expect(res.body).toMatchObject([{ id: 3 }, { id: 7 }, { id: 11 }])
  })

  it('CA-4 responde 404 si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/huracan/partidos')

    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
  })
})
