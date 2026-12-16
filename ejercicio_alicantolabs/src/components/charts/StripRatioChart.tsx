import Plot from './Plot'
import { stripRatio, type flowsByPeriod } from '../../data/aggregate'

export default function StripRatioChart({ flows }: { flows: ReturnType<typeof flowsByPeriod> }) {
  return (
    <Plot
      data={[
        {
          x: flows.periods,
          y: stripRatio(flows),
          name: 'Strip ratio',
          type: 'scatter',
          mode: 'lines+markers',
          line: { color: '#78716c' },
          hovertemplate: 'Año %{x}<br>%{y:.2f} t estéril / t mineral<extra></extra>',
        },
      ]}
      layout={{
        autosize: true,
        height: 350,
        margin: { t: 20, r: 20 },
        xaxis: { title: { text: 'Período (año)' }, dtick: 1 },
        yaxis: { title: { text: 't estéril / t mineral' }, rangemode: 'tozero' },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}