import type { Movement, CapacityUsage, PeriodValue } from '../types'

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

export type Flows = ReturnType<typeof flowsByPeriod>

export const usagePct = (c: CapacityUsage) => (c.usage / c.capacity) * 100

export const fullYears = (rows: CapacityUsage[]) => rows.filter((r) => usagePct(r) >= 99.9).length

export function composition(flows: Flows): [number, number, number] {
  const sum = (a: number[]) => a.reduce((s, v) => s + v, 0)
  const parts = [sum(flows.orePlant), sum(flows.oreDump), sum(flows.waste)]
  const total = parts[0] + parts[1] + parts[2]
  return [(parts[0] / total) * 100, (parts[1] / total) * 100, (parts[2] / total) * 100]
}

export function activePeriods(flows: Flows): Set<number> {
  return new Set(
    flows.periods.filter((_, i) => flows.orePlant[i] + flows.oreDump[i] + flows.waste[i] > 0),
  )
}

export const onlyActive = <T extends { period: number }>(rows: T[], active: Set<number>) =>
  rows.filter((r) => active.has(r.period))