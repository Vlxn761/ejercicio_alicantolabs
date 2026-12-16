import type { View } from '../types'

const OPTIONS: { view: View; title: string; desc: string }[] = [
  { view: 'pbs', title: 'PBS', desc: 'Plan por fases y bancos: decide por grupo de bloques.' },
  { view: 'dbs', title: 'DBS', desc: 'Plan por bloque: decide bloque por bloque.' },
  { view: 'compare', title: 'Comparar', desc: 'Los dos planes lado a lado con valores normalizados.' },
]

export default function Home({ onSelect }: { onSelect: (v: View) => void }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center p-6">
      <h1 className="text-3xl font-bold">Planificación de mina a rajo</h1>
      <p className="mt-2 text-gray-600">Elige el plan a explorar.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {OPTIONS.map((o) => (
          <button
            key={o.view}
            onClick={() => onSelect(o.view)}
            className="rounded-lg border border-gray-200 p-6 text-left shadow-sm transition hover:border-blue-600 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-blue-600">{o.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{o.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}