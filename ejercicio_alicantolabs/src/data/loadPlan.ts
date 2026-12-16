import Papa from 'papaparse'
import type { CapacityUsage, Movement, PlanData, PlanId, PeriodValue } from '../types'

const RENAME: Record<string, string> = {
  PERIOD: 'period', MATERIAL: 'material', DEST: 'dest', QTY: 'qty',
  i: 'period', t: 'period',
  'Usage(i)': 'usage', 'Capacity(i)': 'capacity',
  'UndiscCash(t)': 'undiscounted', 'DiscCash(t)': 'discounted',
  'Perc(t)[%]': 'pct', 'Acc(t)[%]': 'acc',
}

async function readCsv<T>(plan: PlanId, file: string): Promise<T[]> {
  const res = await fetch(`/data/${plan}/${file}`)

  if (!res.ok) {
    throw new Error(`No se pudo cargar ${file} (${res.status})`)
  }

  const csv = await res.text()

  const { data } = Papa.parse<T>(csv, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
    transformHeader: (h) => RENAME[h] ?? h,
  })

  return data
}

export async function loadPlan(plan: PlanId): Promise<PlanData> {
  const [movements, mine, plant, value] = await Promise.all([
    readCsv<Movement>(plan, 'solution.csv'),
    readCsv<CapacityUsage>(plan, 'Mine_capacity.csv'),
    readCsv<CapacityUsage>(plan, 'Process_capacity.csv'),
    readCsv<PeriodValue>(plan, 'objectiveValue.csv'),
  ])

  return { movements, mine, plant, value }
}