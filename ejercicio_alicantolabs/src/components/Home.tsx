import type { View } from '../types'

const OPTIONS: { view: View; title: string; desc: string }[] = [
  { view: 'pbs', title: 'PBS', desc: 'Agrupa los bloques en fases y bancos y decide por grupo' },
  { view: 'dbs', title: 'DBS', desc: 'Decide bloque por bloque' },
  { view: 'compare', title: 'Comparar', desc: 'Los dos planes juntos, en valores normalizados' },
]

export default function Home({ onSelect }: { onSelect: (v: View) => void }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">
      <h1 className="text-4xl font-semibold">Planificación de mina a rajo</h1>
      <p className="mt-3 max-w-prose text-muted">
        Elige un plan o compáralos.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {OPTIONS.map((o) => (
          <li key={o.view}>
            <button
              onClick={() => onSelect(o.view)}
              className="flex w-full flex-col gap-1 py-5 text-left transition-colors hover:text-accent sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="text-2xl font-semibold">{o.title}</span>
              <span className="text-sm text-muted">{o.desc}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}