import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TarjetaPartido } from './TarjetaPartido'

const equipos = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
]
const partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }

describe('TarjetaPartido', () => {
  it('CA-1 indica que gano el local', () => {
    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    expect(screen.getByText('Ganó Camba Cuá FC')).toBeInTheDocument()
  })

  it('CA-2 indica que gano el visitante', () => {
    render(<TarjetaPartido partido={{ ...partido, visitante: 'mandiyu', golesLocal: 0 }} equipos={equipos} />)

    expect(screen.getByText('Ganó Deportivo Mandiyú')).toBeInTheDocument()
  })

  it('CA-3 indica empate', () => {
    render(<TarjetaPartido partido={{ ...partido, golesLocal: 1 }} equipos={equipos} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
  })

  it('CA-4 indica que el partido no se jugo', () => {
    render(<TarjetaPartido partido={{ ...partido, golesLocal: null, golesVisitante: null }} equipos={equipos} />)

    expect(screen.getByText('Sin jugar')).toBeInTheDocument()
  })
})
