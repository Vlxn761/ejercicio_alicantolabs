import { useState } from 'react'
import Home from './components/Home'
import Sidebar from './components/Sidebar'
import PlanView from './components/PlanView'
import CompareView from './components/CompareView'
import type { View } from './types'

export default function App() {
  const [view, setView] = useState<View>('home')

  if (view === 'home') return <Home onSelect={setView} />

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-8 md:flex-row">
      <Sidebar view={view} onSelect={setView} />
      <main className="min-w-0 flex-1">
        {view === 'compare' ? <CompareView /> : <PlanView key={view} plan={view} />}
      </main>
    </div>
  )
}