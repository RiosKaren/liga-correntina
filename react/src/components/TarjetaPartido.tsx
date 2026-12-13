import type { Equipo, Partido } from '../types'

type Props = { partido: Partido; equipos: Equipo[] }

function buscarNombre(equipos: Equipo[], id: string) {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function obtenerGanador({ local, visitante, golesLocal, golesVisitante }: Partido) {
  if (golesLocal === null || golesVisitante === null || golesLocal === golesVisitante) return null
  return golesLocal > golesVisitante ? local : visitante
}

function describirResultado(partido: Partido, equipos: Equipo[]) {
  if (partido.golesLocal === null || partido.golesVisitante === null) return 'Sin jugar'
  const ganador = obtenerGanador(partido)
  return ganador ? `Ganó ${buscarNombre(equipos, ganador)}` : 'Empate'
}

export function TarjetaPartido({ partido, equipos }: Props) {
  const ganador = obtenerGanador(partido)
  const mostrarEquipo = (id: string) => {
    const nombre = buscarNombre(equipos, id)
    return id === ganador ? <strong>{nombre}</strong> : <span>{nombre}</span>
  }

  return (
    <article className="tarjeta" aria-label={`Partido ${partido.id}`}>
      <small>Fecha {partido.fecha}</small>
      <p>
        {mostrarEquipo(partido.local)} {partido.golesLocal ?? '-'} a {partido.golesVisitante ?? '-'}{' '}
        {mostrarEquipo(partido.visitante)}
      </p>
      <p>{describirResultado(partido, equipos)}</p>
    </article>
  )
}
