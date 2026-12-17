import { useEffect, useState } from 'react'
import { loadPlan } from '../data/loadPlan'
import Section from './Section'
import {
  composition, flowsByPeriod, fullYears, stripRatio, usagePct, activePeriods, onlyActive
} from '../data/aggregate'
import CompareLine, { type Series } from './charts/CompareLine'
import CompositionChart from './charts/CompositionChart'
import type { PlanData, PlanId } from '../types'

const PLANS: { id: PlanId; label: string; color: string }[] = [
  { id: 'dbs', label: 'DBS', color: '#60a5fa' },
  { id: 'pbs', label: 'PBS', color: '#f87171' },
]

type Plans = Record<PlanId, PlanData>

function Card({ title, values }: { title: string; values: [string, string] }) {
  return (
    <div className="border-l border-line pl-4">
      <p className="text-sm text-muted">{title}</p>
      <div className="mt-2 flex gap-8">
        {PLANS.map((p, i) => (
          <div key={p.id}>
            <p className="text-sm font-medium" style={{ color: p.color }}>{p.label}</p>
            <p className="text-3xl font-semibold">{values[i]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CompareView() {
  const [plans, setPlans] = useState<Plans | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([loadPlan('dbs'), loadPlan('pbs')])
      .then(([dbs, pbs]) => setPlans({ dbs, pbs }))
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <p className="text-red-400">Error: {error}</p>
  if (!plans) return <p className="text-muted">Cargando…</p>

  const flows = { dbs: flowsByPeriod(plans.dbs.movements), pbs: flowsByPeriod(plans.pbs.movements) }
  const active = { dbs: activePeriods(flows.dbs), pbs: activePeriods(flows.pbs) }
  const mine = (id: PlanId) => onlyActive(plans[id].mine, active[id])
  const plant = (id: PlanId) => onlyActive(plans[id].plant, active[id])
  const value = (id: PlanId) => onlyActive(plans[id].value, active[id])
  const both = <T,>(fn: (id: PlanId) => T): [T, T] => [fn('dbs'), fn('pbs')]

  const line = (x: (id: PlanId) => number[], y: (id: PlanId) => (number | null)[]): Series[] =>
    PLANS.map((p) => ({ name: p.label, color: p.color, x: x(p.id), y: y(p.id) }))

  const period = (rows: { period: number }[]) => rows.map((r) => r.period)

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Comparación DBS vs. PBS</h1>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card
          title="Años con la planta llena"
          values={both((id) => `${fullYears(plant(id))} / ${plant(id).length}`) as [string, string]}
        />
        <Card
          title="Años con la mina saturada"
          values={both((id) => `${fullYears(mine(id))} / ${mine(id).length}`) as [string, string]}
        />
      </div>

      <Section title="Valor acumulado (% del total)">
        <CompareLine
          series={line((id) => period(value(id)), (id) => value(id).map((v) => v.acc))}
          yTitle="% acumulado" yRange={[0, 105]}
        />
      </Section>

      <Section title="Uso de la capacidad de la mina (%)">
        <CompareLine
          series={line((id) => period(mine(id)), (id) => mine(id).map(usagePct))}
          yTitle="% de capacidad usada" yRange={[0, 105]}
        />
      </Section>

      <Section title="Uso de la capacidad de la planta (%)">
        <CompareLine
          series={line((id) => period(plant(id)), (id) => plant(id).map(usagePct))}
          yTitle="% de capacidad usada" yRange={[0, 105]}
        />
      </Section>

      <Section title="Estéril por tonelada de mineral">
        <CompareLine
          series={line((id) => flows[id].periods, (id) => stripRatio(flows[id]))}
          yTitle="t estéril / t mineral"
        />
      </Section>

      <Section title="Composición del material total movido">
        <CompositionChart dbs={composition(flows.dbs)} pbs={composition(flows.pbs)} />
      </Section>
    </div>
  )
}