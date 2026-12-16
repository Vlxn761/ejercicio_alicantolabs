import Plot from './Plot'
import type { flowsByPeriod } from '../data/aggregate'

const MT = 1e6
const toMt = (values: number[]) => values.map((v) => v / MT)

export default function FlowChart({ flows }: { flows: ReturnType<typeof flowsByPeriod> }) {
  const x = flows.periods

  return (
    <Plot
      data={[
        { x, y: toMt(flows.orePlant), name: 'Mineral a planta', type: 'bar', marker: { color: '#16a34a' } },
        { x, y: toMt(flows.oreDump), name: 'Mineral a botadero', type: 'bar', marker: { color: '#f59e0b' } },
        { x, y: toMt(flows.waste), name: 'Estéril', type: 'bar', marker: { color: '#78716c' } },
      ]}
      layout={{
        barmode: 'stack',
        autosize: true,
        height: 400,
        margin: { t: 20, r: 20 },
        xaxis: { title: { text: 'Período (año)' }, dtick: 1 },
        yaxis: { title: { text: 'Millones de toneladas' } },
        legend: { orientation: 'h', y: -0.25 },
        hoverlabel: {
          font: {
            size: 14,
          },
          align: 'left',
          namelength: -1,
        },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}