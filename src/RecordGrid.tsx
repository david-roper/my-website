import { useEffect, useMemo, useRef, useState } from 'react'

type Cell = { x: number; y: number; fill: string; opacity: number }

const GAP = 4

// Same seeded generator as before, so the grid looks identical on every load.
function buildCells(width: number, height: number): { size: number; cells: Cell[] } {
  const size = width < 520 ? 16 : 20
  if (!width || !height) return { size, cells: [] }

  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  const cols = Math.floor((width - GAP) / (size + GAP))
  const rows = Math.floor((height - GAP) / (size + GAP))
  const ox = (width - cols * (size + GAP) + GAP) / 2
  const oy = (height - rows * (size + GAP) + GAP) / 2

  const cells: Cell[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = rnd()
      cells.push({
        x: ox + c * (size + GAP),
        y: oy + r * (size + GAP),
        fill: v < 0.55 ? '#ffffff' : v < 0.8 ? '#b9c8ff' : v < 0.93 ? '#7e98ff' : 'rgba(255,255,255,.12)',
        opacity: v < 0.93 ? 0.92 : 1,
      })
    }
  }
  return { size, cells }
}

export default function RecordGrid() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ width: 0, height: 0 })

  // Track the SVG's size so the grid fills it.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const ro = new ResizeObserver(() => {
      setBox({ width: svg.clientWidth, height: svg.clientHeight })
    })
    ro.observe(svg)
    return () => ro.disconnect()
  }, [])

  const { size, cells } = useMemo(() => buildCells(box.width, box.height), [box.width, box.height])

  // Light up a random cell every 220ms, unless the visitor prefers reduced motion.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || !cells.length) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timeouts = new Set<number>()
    const interval = window.setInterval(() => {
      const el = svg.children[Math.floor(Math.random() * cells.length)]
      if (!el) return
      el.setAttribute('fill', '#ffd84d')
      const t = window.setTimeout(() => {
        el.setAttribute('fill', '#ffffff')
        timeouts.delete(t)
      }, 900)
      timeouts.add(t)
    }, 220)

    return () => {
      clearInterval(interval)
      timeouts.forEach(clearTimeout)
    }
  }, [cells])

  return (
    <svg id="grid" ref={svgRef} role="img" aria-hidden="true" className="absolute inset-0 size-full">
      {cells.map((cell, i) => (
        <rect key={i} x={cell.x} y={cell.y} width={size} height={size} rx={3} fill={cell.fill} opacity={cell.opacity} />
      ))}
    </svg>
  )
}
