import { useEffect, useState } from 'react'
import { loadPlan } from '../data/loadPlan'
import { activePeriods, flowsByPeriod, onlyActive } from '../data/aggregate'
import Section from './Section'
import FlowChart from './charts/FlowChart'
import CapacityChart from './charts/CapacityChart'
import ValueChart from './charts/ValueChart'
import StripRatioChart from './charts/StripRatioChart'
import type { PlanData, PlanId } from '../types'

const ABOUT: Record<PlanId, string> = {
  pbs: 'Agrupa los bloques en fases y bancos y decide por grupo.',
  dbs: 'Decide bloque por bloque.',
}

export default function PlanView({ plan }: { plan: PlanId }) {
  const [data, setData] = useState<PlanData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setData(null)
    setError(null)
    loadPlan(plan)
      .then((d) => setData(d))
      .catch((e) => setError(e.message))    
  }, [plan])

  if (error) return <p className="text-red-400">Error: {error}</p>
  if (!data) return <p className="text-muted">Cargando…</p>

  const flows = flowsByPeriod(data.movements)
  const active = activePeriods(flows)

    return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Plan {plan.toUpperCase()}</h1>
        <p className="mt-1 text-sm text-muted">{ABOUT[plan]}</p>
      </header>

      <Section title="Destino del material por año">
        <FlowChart flows={flows} />
      </Section>

      <Section title="Uso de capacidad de mina y planta">
        <CapacityChart mine={onlyActive(data.mine, active)} plant={onlyActive(data.plant, active)} />
      </Section>

      <Section title="Valor generado por año">
        <ValueChart value={onlyActive(data.value, active)} />
      </Section>

      <Section title="Estéril por tonelada de mineral">
        <StripRatioChart flows={flows} />
      </Section>
    </div>
  )
}