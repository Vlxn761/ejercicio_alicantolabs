import Plot from './Plot'

type Parts = [number, number, number]

export default function CompositionChart({ dbs, pbs }: { dbs: Parts; pbs: Parts }) {
  const names = ['Mineral a planta', 'Mineral a botadero', 'Estéril']
  const colors = ['#16a34a', '#f59e0b', '#78716c']

  return (
    <Plot
      data={names.map((name, i) => ({
        y: ['DBS', 'PBS'],
        x: [dbs[i], pbs[i]],
        name,
        type: 'bar' as const,
        orientation: 'h' as const,
        marker: { color: colors[i] },
        text: [dbs[i], pbs[i]].map((v) => `${v.toFixed(1)}%`),
        textposition: 'inside' as const,
        hovertemplate: `${name}: %{x:.1f}%<extra></extra>`,
      }))}
      layout={{
        barmode: 'stack',
        autosize: true,
        height: 240,
        margin: { t: 20, r: 20 },
        xaxis: { title: { text: '% del material total movido' }, range: [0, 100] },
        legend: { orientation: 'h', y: -0.4 },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}