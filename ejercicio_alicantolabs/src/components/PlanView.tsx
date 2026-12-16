import { useEffect, useState } from 'react'
import { loadPlan } from '../data/loadPlan'
import { flowsByPeriod } from '../data/aggregate'
import FlowChart from './charts/FlowChart'
import CapacityChart from './charts/CapacityChart'
import ValueChart from './charts/ValueChart'
import StripRatioChart from './charts/StripRatioChart'
import type { PlanData, PlanId } from '../types'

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

  if (error) return <p className="text-red-600">Error: {error}</p>
  if (!data) return <p className="text-gray-500">Cargando…</p>

  const flows = flowsByPeriod(data.movements)

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold">Plan {plan.toUpperCase()}</h1>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Destino del material por año</h2>
        <FlowChart flows={flows} />
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Uso de capacidad de mina y planta</h2>
        <CapacityChart mine={data.mine} plant={data.plant} />
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Valor generado por año</h2>
        <ValueChart value={data.value} />
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Estéril por tonelada de mineral</h2>
        <StripRatioChart flows={flows} />
      </section>
    </div>
  )
}