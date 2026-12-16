import Plot from './Plot'
import type { CapacityUsage } from '../types'

const pct = (c: CapacityUsage) => (c.usage / c.capacity) * 100

export default function CapacityChart({ mine, plant }: { mine: CapacityUsage[]; plant: CapacityUsage[] }) {
  //Se asume que los períodos con Usage = 0 corresponden a años futuros, por lo que se omiten
  //Esto excluiría incorrectamente períodos históricos en los que no hubo actividad
  const mineData = mine.filter((r) => r.usage > 0)
  const plantData = plant.filter((r) => r.usage > 0)


  return (
    <Plot
      data={[
        {
          x: mineData.map((r) => r.period),
          y: mineData.map(pct),
          name: 'Mina',
          type: 'bar',
          marker: { color: '#2563eb' },
          hovertemplate: 'Mina, año %{x}: %{y:.1f}%<extra></extra>',
        },
        {
          x: plantData.map((r) => r.period),
          y: plantData.map(pct),
          name: 'Planta',
          type: 'bar',
          marker: { color: '#16a34a' },
          hovertemplate: 'Planta, año %{x}: %{y:.1f}%<extra></extra>',
        },
      ]}
      layout={{
        barmode: 'group',
        autosize: true,
        height: 400,
        margin: { t: 20, r: 20 },
        xaxis: { title: { text: 'Período (año)' }, dtick: 1 },
        yaxis: { title: { text: '% de capacidad usada' }, range: [0, 110] },
        shapes: [
          { type: 'line', xref: 'paper', x0: 0, x1: 1, y0: 100, y1: 100, line: { dash: 'dash', color: '#111827', width: 1 } },
        ],
        legend: { orientation: 'h', y: -0.25 },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}