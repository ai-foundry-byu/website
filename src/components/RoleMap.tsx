"use client"

/* The O*NET role map on /approach (Scott, 2026-12-20): 894 occupations by problem-solving rigor (x)
   and influence (y), the three Strategy roles, and the Builder-Consultant as the AI Foundry mark.
   Data and method: src/lib/role-map.json, from build_plot_rigor_builder_consultant.py (Strategy lab
   notebook, program/onet/scoring/scoring_v5/info_session_chart, DECISIONS.md). Desktop shows the
   whole map; phones show its upper-right corner so the labels stay legible. */

import { useRef, useState, type PointerEvent } from "react"
import data from "@/lib/role-map.json"
import styles from "./RoleMap.module.css"

type Occ = [string, number, number]
const OCCS = data.occupations as Occ[]
const CAREER = Object.fromEntries(data.careers.map((c) => [c.label, c]))
const MC = CAREER["Management Consultant"]
const PM = CAREER["Product Manager"]
const BC = CAREER["Builder-Consultant"]

const NAVY = "var(--navy, #002e5d)"
const ROYAL = "var(--royal, #003da5)"
const SLATE = "#7C878E"
const YELLOW = "#F2CD00"

/* Shapes, centred on 0,0. r = the hexagon's point radius; the solid diamond's half-diagonal is r,
   as in the PNG (matplotlib scales every marker to the same box). The Foundry mark's diamond is
   0.70 of the largest that fits the hexagon's flats, from ai-foundry-logos-v2/icon-only. */
function hexPts(r: number) {
  const h = (r * Math.sqrt(3)) / 2
  return `M${r},0L${r / 2},${h}L${-r / 2},${h}L${-r},0L${-r / 2},${-h}L${r / 2},${-h}Z`
}
function diamondPts(d: number) {
  return `M0,${-d}L${d},0L0,${d}L${-d},0Z`
}
function markPath(r: number) {
  return hexPts(r) + diamondPts(0.7 * ((r * Math.sqrt(3)) / 2))
}

type View = {
  w: number
  h: number
  x0: number
  x1: number
  y0: number
  y1: number
  ticksX: number[]
  ticksY: number[]
  r: number
  dot: number
  fs: number
  quadrants: boolean
  xLabel: string
  yLabel: string
  labels: Record<string, { dx: number; dy: number; lines: string[] }>
}

const FULL: View = {
  w: 1000,
  h: 620,
  x0: 0,
  x1: 100,
  y0: 0,
  y1: 100,
  ticksX: [0, 20, 40, 60, 80, 100],
  ticksY: [0, 20, 40, 60, 80, 100],
  r: 10,
  dot: 3.2,
  fs: 13,
  quadrants: true,
  xLabel: "Problem-solving rigor: structured judgment and quantitative technical depth",
  yLabel: "Influence and collaboration: communication, persuasion, leadership and coordination",
  labels: {
    MC: { dx: -34, dy: -46, lines: ["Management", "Consultant"] },
    CSA: { dx: -40, dy: 44, lines: ["Corporate Strategy", "Analyst"] },
    PM: { dx: 40, dy: 0, lines: ["Product", "Manager"] },
    BC: { dx: 40, dy: -40, lines: ["Builder-Consultant"] },
  },
}

const ZOOM: View = {
  w: 390,
  h: 470,
  x0: 50,
  x1: 100,
  y0: 40,
  y1: 100,
  ticksX: [50, 60, 70, 80, 90, 100],
  ticksY: [40, 50, 60, 70, 80, 90, 100],
  r: 9,
  dot: 3,
  fs: 12,
  quadrants: false,
  xLabel: "Problem-solving rigor",
  yLabel: "Influence and collaboration",
  labels: {
    MC: { dx: -24, dy: -48, lines: ["Management", "Consultant"] },
    CSA: { dx: 14, dy: 134, lines: ["Corporate", "Strategy Analyst"] },
    PM: { dx: 30, dy: 0, lines: ["Product", "Manager"] },
    BC: { dx: 24, dy: -48, lines: ["Builder-", "Consultant"] },
  },
}

const PAD = { l: 52, r: 14, t: 14, b: 50 }

function Chart({ v, hover, onHover }: { v: View; hover: number | null; onHover: (i: number | null) => void }) {
  const ref = useRef<SVGSVGElement>(null)
  const pw = v.w - PAD.l - PAD.r
  const ph = v.h - PAD.t - PAD.b
  const sx = (x: number) => PAD.l + ((x - v.x0) / (v.x1 - v.x0)) * pw
  const sy = (y: number) => PAD.t + ((v.y1 - y) / (v.y1 - v.y0)) * ph
  const inView = (x: number, y: number) => x >= v.x0 && x <= v.x1 && y >= v.y0 && y <= v.y1

  // Nearest occupation to the pointer, within 14 viewBox units: works for mouse and touch alike.
  const pick = (e: PointerEvent<SVGSVGElement>) => {
    const svg = ref.current
    const m = svg?.getScreenCTM()
    if (!svg || !m) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    let best = -1
    let bd = 14 * 14
    OCCS.forEach(([, x, y], i) => {
      if (!inView(x, y)) return
      const d = (sx(x) - p.x) ** 2 + (sy(y) - p.y) ** 2
      if (d < bd) {
        bd = d
        best = i
      }
    })
    onHover(best >= 0 ? best : null)
  }

  // Strategy career zone: the PNG's ellipse around the highlighted roles (+9 units, at least 12 x 18).
  const xs = [MC.rigor, PM.rigor, BC.rigor]
  const ys = [MC.influence, PM.influence, BC.influence]
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2
  const rx = Math.max((Math.max(...xs) - Math.min(...xs)) / 2 + 9, 12)
  const ry = Math.max((Math.max(...ys) - Math.min(...ys)) / 2 + 9, 18)
  const erx = (rx / (v.x1 - v.x0)) * pw
  const ery = (ry / (v.y1 - v.y0)) * ph

  const label = (key: string, x: number, y: number, color: string) => {
    const L = v.labels[key]
    const lh = v.fs + 3
    const bw = Math.max(...L.lines.map((s) => s.length)) * v.fs * 0.6 + 20
    const bh = L.lines.length * lh + 12
    const left = L.dx < 0
    const bx = left ? x + L.dx - bw : x + L.dx
    const by = y + L.dy - bh / 2
    const ex = left ? bx + bw : bx
    const ey = by + bh / 2
    return (
      <g key={key}>
        <line x1={x} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth={1.4} />
        <rect x={bx} y={by} width={bw} height={bh} rx={4} fill={color} stroke="#fff" strokeWidth={1.4} />
        {L.lines.map((s, i) => (
          <text
            key={s}
            x={left ? bx + bw - 9 : bx + 9}
            y={by + 6 + lh * (i + 0.78)}
            textAnchor={left ? "end" : "start"}
            fontSize={v.fs}
            fontWeight={600}
            fill="#fff"
          >
            {s}
          </text>
        ))}
      </g>
    )
  }

  const r = v.r
  const mcx = sx(MC.rigor)
  const mcy = sy(MC.influence)
  const pmx = sx(PM.rigor)
  const pmy = sy(PM.influence)
  const bcx = sx(BC.rigor)
  const bcy = sy(BC.influence)
  const hv = hover !== null ? OCCS[hover] : null

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${v.w} ${v.h}`}
      width="100%"
      role="img"
      aria-label={
        "Scatter chart of 894 occupations in O*NET 30.2 by problem-solving rigor and influence. " +
        `Management Consultant and Corporate Strategy Analyst sit at rigor ${MC.rigor}, influence ${MC.influence}. ` +
        `Product Manager sits at rigor ${PM.rigor}, influence ${PM.influence}. ` +
        `The Builder-Consultant, the Foundry's target profile, sits at rigor ${BC.rigor}, influence ${BC.influence}: ` +
        "a product manager's rigor and a management consultant's influence, in the upper-right Strategy career zone."
      }
      style={{ display: "block", fontFamily: "var(--font-body)", touchAction: "pan-y" }}
      onPointerMove={pick}
      onPointerDown={pick}
      onPointerLeave={() => onHover(null)}
    >
      <defs>
        <clipPath id={`plot-${v.w}`}>
          <rect x={PAD.l} y={PAD.t} width={pw} height={ph} />
        </clipPath>
      </defs>
      {/* grid and axes */}
      {v.ticksX.map((t) => (
        <g key={`x${t}`}>
          <line x1={sx(t)} x2={sx(t)} y1={PAD.t} y2={PAD.t + ph} stroke={SLATE} strokeOpacity={0.13} />
          <text x={sx(t)} y={PAD.t + ph + 16} textAnchor="middle" fontSize={v.fs - 1} fill={NAVY}>
            {t}
          </text>
        </g>
      ))}
      {v.ticksY.map((t) => (
        <g key={`y${t}`}>
          <line x1={PAD.l} x2={PAD.l + pw} y1={sy(t)} y2={sy(t)} stroke={SLATE} strokeOpacity={0.13} />
          <text x={PAD.l - 8} y={sy(t) + 4} textAnchor="end" fontSize={v.fs - 1} fill={NAVY}>
            {t}
          </text>
        </g>
      ))}
      <rect x={PAD.l} y={PAD.t} width={pw} height={ph} fill="none" stroke={SLATE} strokeOpacity={0.5} />
      <text x={PAD.l + pw / 2} y={v.h - 8} textAnchor="middle" fontSize={v.fs} fontWeight={600} fill={NAVY}>
        {v.xLabel}
      </text>
      <text
        transform={`translate(${14},${PAD.t + ph / 2}) rotate(-90)`}
        textAnchor="middle"
        fontSize={v.fs}
        fontWeight={600}
        fill={NAVY}
      >
        {v.yLabel}
      </text>

      <g clipPath={`url(#plot-${v.w})`}>
        <line x1={sx(50)} x2={sx(50)} y1={PAD.t} y2={PAD.t + ph} stroke={SLATE} strokeDasharray="4 4" strokeOpacity={0.35} />
        <line x1={PAD.l} x2={PAD.l + pw} y1={sy(50)} y2={sy(50)} stroke={SLATE} strokeDasharray="4 4" strokeOpacity={0.35} />
        {v.quadrants &&
          (
            [
              [96, 97, "BOTH-AND", "high rigor, high influence", "end"],
              [96, 3, "RIGOR-LED", "high rigor, lower influence", "end"],
              [4, 97, "INFLUENCE-LED", "lower rigor, high influence", "start"],
              [4, 3, "ROUTINE", "lower rigor, lower influence", "start"],
            ] as const
          ).map(([x, y, t, sub, a]) => (
            <g key={t}>
              <text x={sx(x)} y={y > 50 ? sy(y) + 12 : sy(y)} textAnchor={a} fontSize={v.fs} fontWeight={700} fill={NAVY} fillOpacity={0.6} letterSpacing="0.04em">
                {t}
              </text>
              <text x={sx(x)} y={y > 50 ? sy(y) + 28 : sy(y) - 16} textAnchor={a} fontSize={v.fs - 2} fontStyle="italic" fill={SLATE}>
                {sub}
              </text>
            </g>
          ))}
        {!v.quadrants && (
          <text x={PAD.l + pw - 6} y={PAD.t + 16} textAnchor="end" fontSize={v.fs - 1} fontWeight={700} fill={NAVY} fillOpacity={0.6} letterSpacing="0.04em">
            BOTH-AND
          </text>
        )}

        {/* the zone */}
        <ellipse cx={sx(cx)} cy={sy(cy)} rx={erx} ry={ery} fill={YELLOW} fillOpacity={0.1} stroke={NAVY} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={sx(cx)} y={sy(cy) + ery + 18} textAnchor="middle" fontSize={v.fs - 3} fontWeight={700} fill={NAVY} fillOpacity={0.75} letterSpacing="0.3em">
          STRATEGY CAREER ZONE
        </text>

        {/* every occupation */}
        <g fill={SLATE} fillOpacity={0.3}>
          {OCCS.map(([t, x, y]) => (inView(x, y) ? <circle key={t + x + y} cx={sx(x)} cy={sy(y)} r={v.dot} /> : null))}
        </g>
        {hv && <circle cx={sx(hv[1])} cy={sy(hv[2])} r={v.dot + 3} fill="none" stroke={NAVY} strokeWidth={1.5} />}

        {/* guide from Product Manager up to the Builder-Consultant, stopping at both markers */}
        <line x1={pmx} x2={bcx} y1={pmy - r - 2} y2={bcy + r + 3} stroke={ROYAL} strokeWidth={1.2} strokeDasharray="2 3" />
      </g>

      {/* the roles */}
      {label("MC", mcx, mcy, NAVY)}
      {label("CSA", mcx, mcy, NAVY)}
      {label("PM", pmx, pmy, NAVY)}
      {label("BC", bcx, bcy, ROYAL)}
      <path transform={`translate(${mcx},${mcy})`} d={diamondPts(r)} fill={NAVY} stroke="#fff" strokeWidth={2} />
      <path transform={`translate(${pmx},${pmy})`} d={hexPts(r)} fill={NAVY} stroke="#fff" strokeWidth={2} />
      {/* The Foundry mark: a white hexagon carries the halo, so no stroke traces the cutout. */}
      <path transform={`translate(${bcx},${bcy})`} d={hexPts(r)} fill="#fff" stroke="#fff" strokeWidth={2.5} />
      <path transform={`translate(${bcx},${bcy})`} d={markPath(r)} fill={ROYAL} fillRule="evenodd" />
    </svg>
  )
}

export function RoleMap() {
  const [hover, setHover] = useState<number | null>(null)
  const hv = hover !== null ? OCCS[hover] : null
  return (
    <figure style={{ margin: 0 }}>
      <div className={styles.full}>
        <Chart v={FULL} hover={hover} onHover={setHover} />
      </div>
      <div className={styles.zoom}>
        <Chart v={ZOOM} hover={hover} onHover={setHover} />
        <p className={styles.note} style={{ fontSize: 13 }}>The upper-right corner of the map. A wider screen shows all 894 occupations.</p>
      </div>
      <p aria-live="polite" className={styles.hover} style={{ fontSize: 13 }}>
        {hv ? `${hv[0]}: rigor ${hv[1]}, influence ${hv[2]}` : "Hover over or tap a dot to see the occupation."}
      </p>
    </figure>
  )
}
