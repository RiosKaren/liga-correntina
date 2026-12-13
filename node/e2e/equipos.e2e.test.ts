import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: servidor levantado', () => {
  it('responde la lista de equipos por HTTP', async () => {
    const res = await fetch(`${url}/equipos`)

    expect(res.status).toBe(200)
    expect(await res.json()).toContainEqual({ id: 'boca-unidos', nombre: 'Boca Unidos' })
  })

  it('HU-1 HU-2 carga un resultado y lo ve al consultar el equipo', async () => {
    const resultado = { fecha: 3, local: 'boca', visitante: 'alvear', golesLocal: 1, golesVisitante: 3 }

    await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resultado),
    })
    const res = await fetch(`${url}/equipos/alvear/partidos`)

    expect(await res.json()).toContainEqual({ id: 11, ...resultado })
  })
})
