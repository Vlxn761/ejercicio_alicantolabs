import type { View } from '../types'

const ITEMS: { view: View; label: string }[] = [
  { view: 'pbs', label: 'PBS' },
  { view: 'dbs', label: 'DBS' },
  { view: 'compare', label: 'Comparar' },
]

export default function Sidebar({ view, onSelect }: { view: View; onSelect: (v: View) => void }) {
  return (
    <aside className="w-full shrink-0 md:sticky md:top-6 md:w-44 md:self-start">
      <button
        onClick={() => onSelect('home')}
        className="mb-4 text-sm text-gray-500 hover:text-gray-900"
      >
        Inicio
      </button>
      <nav className="flex gap-2 md:flex-col">
        {ITEMS.map((i) => (
          <button
            key={i.view}
            onClick={() => onSelect(i.view)}
            className={`rounded px-4 py-2 text-left text-sm font-medium ${
              view === i.view ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {i.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}