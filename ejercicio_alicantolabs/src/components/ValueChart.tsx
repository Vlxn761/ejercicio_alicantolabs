import Plot from './Plot'
import type { PeriodValue } from '../types'

export default function ValueChart({ value }: { value: PeriodValue[] }) {
  // Se asume que los períodos con discounted = 0 corresponden a años futuros.
  const data = value.filter((r) => r.discounted !== 0)
  const x = data.map((r) => r.period)

  return (
    <Plot
      data={[
        {
          x,
          y: data.map((r) => r.discounted),
          name: 'Valor descontado del año',
          type: 'bar',
          marker: { color: '#7c3aed' },
          customdata: data.map((r) => r.pct),
          hovertemplate: 'Año %{x}<br>Valor descontado: %{y:,.0f}<br>%{customdata:.1f}% del total<extra></extra>',
        },
        {
          x,
          y: data.map((r) => r.acc),
          name: '% acumulado',
          type: 'scatter',
          mode: 'lines+markers',
          yaxis: 'y2',
          line: { color: '#f59e0b' },
          hovertemplate: 'Año %{x}<br>Acumulado: %{y:.1f}%<extra></extra>',
        },
      ]}
      layout={{
        autosize: true,
        height: 400,
        margin: { t: 20, r: 60 },
        xaxis: { title: { text: 'Período (año)' }, dtick: 1 },
        yaxis: { title: { text: 'Valor descontado' } },
        yaxis2: {
          title: { text: '% acumulado del valor total' },
          overlaying: 'y',
          side: 'right',
          range: [0, 105],
          dtick: 20,
          showgrid: false,
        },
        shapes: [
          { type: 'line', xref: 'paper', yref: 'y2', x0: 0, x1: 1, y0: 50, y1: 50, line: { dash: 'dot', color: '#6b7280', width: 1 } },
        ],
        legend: { orientation: 'h', y: -0.25 },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}