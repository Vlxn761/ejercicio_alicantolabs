import type { Movement } from '../types'

export function sumByPeriod(
  movements: Movement[],
  periods: number[],
  filter: (m: Movement) => boolean,
): number[] {
  return periods.map((p) =>
    movements
      .filter((m) => m.period === p && filter(m))
      .reduce((sum, m) => sum + m.qty, 0)
  )
}

export function flowsByPeriod(movements: Movement[]) {
  const periods = [...new Set(movements.map((m) => m.period))].sort((a, b) => a - b)

  return {
    periods,
    orePlant: sumByPeriod(movements, periods, (m) => m.material === 'ore' && m.dest === 'Plant'),
    oreDump: sumByPeriod(movements, periods, (m) => m.material === 'ore' && m.dest === 'Dump'),
    waste: sumByPeriod(movements, periods, (m) => m.material === 'waste'),
  }
}

export function stripRatio(flows: ReturnType<typeof flowsByPeriod>): (number | null)[] {
  return flows.periods.map((_, i) => {
    const ore = flows.orePlant[i] + flows.oreDump[i]
    return ore > 0 ? flows.waste[i] / ore : null
  })
}