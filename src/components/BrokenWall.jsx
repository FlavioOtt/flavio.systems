import { useMemo, useRef } from 'react'
import CodeView from './CodeView'
import { useInView } from '../hooks/useInView'

// Gerador pseudoaleatório com semente: a rachadura é sempre a mesma.
function seeded(seed) {
  let s = seed % 2147483647 || 1
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

const f = (n) => n.toFixed(2)
const toPath = (pts) => 'M' + pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ') + 'Z'
const toClip = (pts) => `polygon(${pts.map(([x, y]) => `${f(x)}% ${f(y)}%`).join(',')})`

function buildHole(seed) {
  const r = seeded(seed)
  const n = 28
  const c = 50
  const outer = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (r() - 0.5) * 0.15
    const jag = i % 2 ? r() * 7 : -r() * 3.5
    const rad = 35 + jag + Math.sin(a * 3 + seed) * 3
    outer.push([c + Math.cos(a) * rad, c + Math.sin(a) * rad])
  }
  // Espessura da parede: borda interna recolhida e deslocada, mais grossa no alto à esquerda.
  const inner = outer.map(([x, y]) => [c + (x - c) * 0.86 + 1.8, c + (y - c) * 0.86 + 2.4])

  const cracks = []
  outer.forEach(([x, y], i) => {
    if (r() < 0.4) return
    let px = x
    let py = y
    let ang = Math.atan2(y - c, x - c)
    const d = [`M${f(px)} ${f(py)}`]
    const segs = 2 + Math.floor(r() * 4)
    for (let k = 0; k < segs; k++) {
      ang += (r() - 0.5) * 0.9
      const len = 3 + r() * 7
      px += Math.cos(ang) * len
      py += Math.sin(ang) * len
      d.push(`L${f(px)} ${f(py)}`)
      if (r() < 0.3) {
        const ba = ang + (r() > 0.5 ? 0.8 : -0.8)
        const bl = 2 + r() * 4
        cracks.push({ d: `M${f(px)} ${f(py)} L${f(px + Math.cos(ba) * bl)} ${f(py + Math.sin(ba) * bl)}`, w: 0.8, delay: 0.55 + i * 0.012 })
      }
    }
    cracks.push({ d: d.join(' '), w: 1.6, delay: 0.35 + i * 0.012 })
  })

  const chips = Array.from({ length: 11 }, (_, i) => {
    const a = r() * Math.PI * 2
    const rad = 40 + r() * 14
    const s = 1.2 + r() * 2.6
    const x = c + Math.cos(a) * rad
    const y = c + Math.sin(a) * rad
    const pts = [
      [x, y - s],
      [x + s * (0.6 + r() * 0.6), y + s * 0.3],
      [x - s * 0.2, y + s * (0.6 + r() * 0.5)],
      [x - s * (0.7 + r() * 0.4), y],
    ]
    return { d: toPath(pts), delay: (i * 0.37) % 3, dur: 4 + r() * 3 }
  })

  return { outer, inner, cracks, chips }
}

export default function BrokenWall({ source, file, seed = 7, className = '' }) {
  const [ref, inView] = useInView(0.25)
  const hole = useMemo(() => buildHole(seed), [seed])
  const frame = useRef(0)

  const onMove = (e) => {
    const el = ref.current
    if (!el || frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const b = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - b.left) / b.width - 0.5).toFixed(3))
      el.style.setProperty('--my', ((e.clientY - b.top) / b.height - 0.5).toFixed(3))
    })
  }

  const gid = `rim-${seed}`

  return (
    <div
      ref={ref}
      className={`wall ${inView ? 'is-broken' : ''} ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => {
        ref.current?.style.setProperty('--mx', 0)
        ref.current?.style.setProperty('--my', 0)
      }}
    >
      <div className="wall-dust" aria-hidden="true" />
      <div className="wall-hole">
        <div className="wall-code" style={{ clipPath: toClip(hole.inner) }}>
          <CodeView source={source} file={file} />
          <div className="wall-depth" aria-hidden="true" />
        </div>
        <svg className="wall-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#030106" />
              <stop offset="0.55" stopColor="#140b24" />
              <stop offset="1" stopColor="#3a2264" />
            </linearGradient>
          </defs>
          <path d={toPath(hole.outer) + ' ' + toPath(hole.inner)} fill={`url(#${gid})`} fillRule="evenodd" />
          <path d={toPath(hole.outer)} className="wall-edge" vectorEffect="non-scaling-stroke" />
          {hole.cracks.map((c, i) => (
            <g key={i} style={{ '--cd': `${c.delay}s` }} className="crack">
              <path d={c.d} pathLength="1" className="crack-dark" strokeWidth={c.w + 1.2} vectorEffect="non-scaling-stroke" />
              <path d={c.d} pathLength="1" className="crack-light" strokeWidth={c.w * 0.5} vectorEffect="non-scaling-stroke" transform="translate(.25 .35)" />
            </g>
          ))}
          {hole.chips.map((c, i) => (
            <path key={i} d={c.d} className="chip" style={{ '--cd': `${c.delay}s`, '--dur': `${c.dur}s` }} />
          ))}
        </svg>
      </div>
      <p className="wall-caption">
        Este buraco mostra o código-fonte real desta seção.
      </p>
    </div>
  )
}
