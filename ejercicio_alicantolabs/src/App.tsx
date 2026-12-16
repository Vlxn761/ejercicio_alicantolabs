import { useEffect, useState } from 'react'
import { loadPlan } from './data/loadPlan'
import { flowsByPeriod } from './data/aggregate'
import FlowChart from './components/FlowChart'
import CapacityChart from './components/CapacityChart'
import ValueChart from './components/ValueChart'
import StripRatioChart from './components/StripRatioChart'
import type { PlanData, PlanId } from './types'

export default function App() {
  const [plan, setPlan] = useState<PlanId>('pbs')
  const [data, setData] = useState<PlanData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setData(null)
    setError(null)
    loadPlan(plan)
      .then((d) => setData(d))
      .catch((e) => setError(e.message))
  }, [plan])

  return (
    <div className="mx-auto max-w-5xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Plan minero</h1>
        <div className="flex gap-2">
          {(['pbs', 'dbs'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPlan(p)}
              className={`rounded px-4 py-1 text-sm font-medium ${plan === p ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      {error && <p className="text-red-600">Error: {error}</p>}
      {!data && !error && <p className="text-gray-500">Cargando…</p>}

      {data && (
        <>
          <section>
            <h2 className="mb-2 text-lg font-semibold">Destino del material por año</h2>
            <FlowChart flows={flowsByPeriod(data.movements)} />
          </section>

          <section className="mt-10">
            <h2 className="mb-2 text-lg font-semibold">Uso de capacidad de mina y planta</h2>
            <CapacityChart mine={data.mine} plant={data.plant} />
          </section>

          <section className="mt-10">
            <h2 className="mb-2 text-lg font-semibold">Valor generado por año</h2>
            <ValueChart value={data.value} />
          </section>

          <section className="mt-10">
            <h2 className="mb-2 text-lg font-semibold">Estéril por tonelada de mineral</h2>
            <StripRatioChart flows={flowsByPeriod(data.movements)} />
          </section>
        </>
      )}
    </div>
  )
}