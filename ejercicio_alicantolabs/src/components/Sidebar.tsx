import type { View } from '../types'

const ITEMS: { view: View; label: string }[] = [
  { view: 'pbs', label: 'PBS' },
  { view: 'dbs', label: 'DBS' },
  { view: 'compare', label: 'Comparar' },
]

export default function Sidebar({ view, onSelect }: { view: View; onSelect: (v: View) => void }) {
  return (
    <aside className="w-full shrink-0 md:sticky md:top-8 md:w-40 md:self-start">
      <button
        onClick={() => onSelect('home')}
        className="mb-6 text-sm text-muted transition-colors hover:text-ink"
      >
        Inicio
      </button>
      <nav className="flex gap-4 md:flex-col md:gap-0 md:border-l md:border-line">
        {ITEMS.map((i) => (
          <button
            key={i.view}
            onClick={() => onSelect(i.view)}
            className={`py-2 text-left text-sm font-medium transition-colors md:-ml-px md:border-l-2 md:px-4 ${
              view === i.view
                ? 'text-accent md:border-accent'
                : 'text-muted hover:text-ink md:border-transparent'
            }`}
          >
            {i.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}