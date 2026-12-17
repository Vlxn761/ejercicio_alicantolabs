import Plot from './Plot'

export interface Series {
  name: string
  color: string
  x: number[]
  y: (number | null)[]
}

export default function CompareLine({
  series, yTitle, yRange,
}: { series: Series[]; yTitle: string; yRange?: [number, number] }) {
  return (
    <Plot
      data={series.map((s) => ({
        x: s.x,
        y: s.y,
        name: s.name,
        type: 'scatter' as const,
        mode: 'lines+markers' as const,
        line: { color: s.color },
        hovertemplate: `${s.name}, año %{x}: %{y:.1f}<extra></extra>`,
      }))}
      layout={{
        autosize: true,
        height: 340,
        margin: { t: 20, r: 20 },
        xaxis: { title: { text: 'Período (año)' }, dtick: 1 },
        yaxis: { title: { text: yTitle }, range: yRange, rangemode: yRange ? undefined : 'tozero' },
        legend: { orientation: 'h', y: -0.3 },
      }}
      useResizeHandler
      style={{ width: '100%' }}
      config={{ displaylogo: false, responsive: true }}
    />
  )
}