import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

export const app = express()
app.use(express.json())

export const fixture: Partido[] = partidos.map((partido) => ({ ...partido }))

function esGolValido(goles: unknown): goles is number {
  return Number.isInteger(goles) && (goles as number) >= 0
}

function buscarPartido(datos: Partial<Partido>) {
  return fixture.find(
    (partido) =>
      partido.fecha === datos.fecha &&
      partido.local === datos.local &&
      partido.visitante === datos.visitante,
  )
}

function listarPartidos(equipoId: string) {
  return fixture.filter((partido) => partido.local === equipoId || partido.visitante === equipoId)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const datos: Partial<Partido> = req.body ?? {}
  const { golesLocal, golesVisitante } = datos
  if (!esGolValido(golesLocal) || !esGolValido(golesVisitante)) {
    return res.status(400).json({ error: 'Los goles deben ser enteros mayores o iguales a 0' })
  }
  const partido = buscarPartido(datos)
  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe en el fixture' })
  }
  Object.assign(partido, { golesLocal, golesVisitante })
  res.status(201).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!equipos.some((equipo) => equipo.id === id)) {
    return res.status(404).json({ error: 'El equipo no existe' })
  }
  res.json(listarPartidos(id))
})
