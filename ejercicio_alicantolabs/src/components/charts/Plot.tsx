import createPlotlyComponent from 'react-plotly.js/factory'
import Plotly from 'plotly.js-dist-min'
import type { Config, Data, Layout } from 'plotly.js-dist-min'
import type { CSSProperties } from 'react'

const BasePlot = createPlotlyComponent(Plotly)

const INK = '#1b2328'
const GRID = '#dce1e3'
const axis = { automargin: true, gridcolor: GRID, zerolinecolor: GRID, linecolor: GRID }

interface PlotProps {
  data: Data[]
  layout?: Partial<Layout>
  config?: Partial<Config>
  style?: CSSProperties
}

export default function Plot({ data, layout = {}, config = {}, style = {} }: PlotProps) {
  const height = layout.height ?? 400

  return (
    <BasePlot
      data={data}
      layout={{
        autosize: true,
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: { family: '"IBM Plex Sans", system-ui, sans-serif', color: INK, size: 12 },
        hoverlabel: { bgcolor: '#ffffff', bordercolor: GRID, font: { color: INK } },
        ...layout,
        height,
        margin: { t: 20, r: 20, b: 100, l: 60, ...layout.margin },
        legend: { orientation: 'h', yanchor: 'top', y: -0.2, ...layout.legend },
        xaxis: { ...axis, ...layout.xaxis },
        yaxis: { ...axis, ...layout.yaxis },
      }}
      useResizeHandler
      style={{ width: '100%', height, ...style }}
      config={{ displaylogo: false, responsive: true, ...config }}
    />
  )
}