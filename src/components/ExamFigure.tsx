/** The two figures an exam answer has to draw: the scatter plot with its
    regression line, and the step function of a distribution function. Both are
    drawn here, from the numbers the answer states, in the sheet's ink. */

export type ExamFigureData =
  | {
      kind: 'scatter'
      points: [number, number][]
      /** The two ends of the regression line, already computed. */
      line: [[number, number], [number, number]]
      xLabel?: string
      yLabel?: string
    }
  | {
      kind: 'step'
      /** The right edge of each class, and the value of F there. */
      steps: [number, number][]
      xLabel?: string
      yLabel?: string
    }

const W = 300
const H = 190
const PAD = { l: 32, r: 12, t: 12, b: 28 }

/** A round step for the axis: 1, 2, 2.5 or 5 times a power of ten. */
function niceStep(span: number, count: number) {
  const raw = span / count
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const norm = raw / mag
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10
  return step * mag
}

/** Round bounds and the ticks inside them. */
function axis(min: number, max: number, count = 5) {
  const step = niceStep(max - min, count - 1)
  const lo = Math.floor(min / step) * step
  const hi = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6)
  return { lo, hi, ticks }
}

const fmt = (v: number) => {
  const s = Math.abs(v) >= 1 ? String(Math.round(v * 100) / 100) : String(v)
  return s.replace('.', ',')
}

function Frame({
  xLabel,
  yLabel,
  xTicks,
  yTicks,
  px,
  py,
  children,
}: {
  xLabel?: string
  yLabel?: string
  xTicks: number[]
  yTicks: number[]
  px: (x: number) => number
  py: (y: number) => number
  children: React.ReactNode
}) {
  return (
    <svg className="xf-svg" viewBox={`0 0 ${W} ${H}`} role="img">
      <g className="xf-grid">
        {yTicks.map((y) => (
          <line key={`gy${y}`} x1={PAD.l} x2={W - PAD.r} y1={py(y)} y2={py(y)} />
        ))}
      </g>
      <g className="xf-axis">
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} />
      </g>
      <g className="xf-tick">
        {xTicks.map((x) => (
          <g key={`tx${x}`}>
            <line x1={px(x)} x2={px(x)} y1={H - PAD.b} y2={H - PAD.b + 3} />
            <text x={px(x)} y={H - PAD.b + 13} textAnchor="middle">
              {fmt(x)}
            </text>
          </g>
        ))}
        {yTicks.map((y) => (
          <g key={`ty${y}`}>
            <line x1={PAD.l - 3} x2={PAD.l} y1={py(y)} y2={py(y)} />
            <text x={PAD.l - 6} y={py(y) + 3} textAnchor="end">
              {fmt(y)}
            </text>
          </g>
        ))}
      </g>
      {children}
      {xLabel ? (
        <text className="xf-name" x={W - PAD.r} y={H - 5} textAnchor="end">
          {xLabel}
        </text>
      ) : null}
      {yLabel ? (
        <text className="xf-name" x={3} y={PAD.t + 4} textAnchor="start">
          {yLabel}
        </text>
      ) : null}
    </svg>
  )
}

export function ExamFigure({ data }: { data: ExamFigureData }) {
  if (data.kind === 'scatter') {
    const xs = [...data.points.map((p) => p[0]), ...data.line.map((p) => p[0])]
    const ys = [...data.points.map((p) => p[1]), ...data.line.map((p) => p[1])]
    const xa = axis(Math.min(...xs), Math.max(...xs), 5)
    const ya = axis(Math.min(...ys), Math.max(...ys), 4)
    const px = (x: number) => PAD.l + ((x - xa.lo) / (xa.hi - xa.lo)) * (W - PAD.l - PAD.r)
    const py = (y: number) => H - PAD.b - ((y - ya.lo) / (ya.hi - ya.lo)) * (H - PAD.t - PAD.b)
    const [[ax, ay], [bx, by]] = data.line
    return (
      <figure className="xf">
        <Frame xLabel={data.xLabel} yLabel={data.yLabel} xTicks={xa.ticks} yTicks={ya.ticks} px={px} py={py}>
          <line className="xf-line" x1={px(ax)} y1={py(ay)} x2={px(bx)} y2={py(by)} />
          {data.points.map(([x, y], i) => (
            <rect key={i} className="xf-dot" x={px(x) - 2.4} y={py(y) - 2.4} width={4.8} height={4.8} />
          ))}
        </Frame>
      </figure>
    )
  }

  const edges = data.steps.map((s) => s[0])
  const xa = axis(0, Math.max(...edges), 5)
  const px = (x: number) => PAD.l + ((x - xa.lo) / (xa.hi - xa.lo)) * (W - PAD.l - PAD.r)
  const py = (y: number) => H - PAD.b - y * (H - PAD.t - PAD.b)
  const pts: string[] = [`${px(xa.lo)},${py(0)}`]
  let prev = 0
  for (const [edge, value] of data.steps) {
    pts.push(`${px(edge)},${py(prev)}`)
    pts.push(`${px(edge)},${py(value)}`)
    prev = value
  }
  pts.push(`${px(xa.hi)},${py(prev)}`)
  return (
    <figure className="xf">
      <Frame
        xLabel={data.xLabel}
        yLabel={data.yLabel}
        xTicks={xa.ticks}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        px={px}
        py={py}
      >
        <polyline className="xf-step" points={pts.join(' ')} />
      </Frame>
    </figure>
  )
}
