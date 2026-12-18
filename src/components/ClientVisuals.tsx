import { Icon } from "@/components/ds/Icon"
import type { TeamSeat, TimelineSpec } from "@/lib/content"

/**
 * The client pages' visuals (redesign 2026-12-17): who is on a Foundry team, the 13-week
 * engagement timeline, and numbered steps. Server components; styles in globals.css (.af-tv,
 * .af-tl__*, .af-steps).
 */

export function TeamVisual({ team, bare = false }: { team: { label: string; seats: TeamSeat[] }; bare?: boolean }) {
  return (
    <div className={`af-tv${bare ? " af-tv--bare" : ""}`} role="img" aria-label={team.label}>
      <span className="af-tv__k">Foundry team</span>
      <div className="af-tv__items">
        {team.seats.map((s) => (
          <span key={s.label} className="af-tv__item">
            <span className={`af-av af-av--${s.kind}`} aria-hidden="true">
              {s.kind === "more" ? "+" : <Icon name="user" size={18} />}
            </span>
            <span className="af-tv__lab">{s.label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * Weeks 1 to 13 drawn to scale, a dashed pre-term column and a dashed after-term fork. On wide
 * screens a 15-column grid (pre-term, 13 weeks, after); at 760px and below a vertical list.
 */
export function Timeline({ spec }: { spec: TimelineSpec }) {
  return (
    <ol className="af-tl__grid" aria-label={spec.label}>
      {spec.phases.map((p) => (
        <li key={p.name} className={`af-tl__ph${p.kind ? ` af-tl__ph--${p.kind}` : ""}`}>
          <span className="af-tl__bar" style={{ gridColumn: `${p.from} / ${p.to}` }}>
            {p.ticks ? (
              <span className="af-tl__segs">
                {Array.from({ length: p.ticks }, (_, i) => (
                  <span key={i} className={`af-tl__seg${p.weekly ? " af-tl__seg--wk" : ""}`} />
                ))}
              </span>
            ) : null}
          </span>
          <span className={`af-tl__lab${p.end ? " af-tl__lab--end" : ""}`} style={{ gridColumn: `${p.from} / ${p.to}`, gridRow: p.row }}>
            <span className="af-tl__name">{p.name}</span>
            <span className="af-tl__when">{p.when}</span>
            <span className="af-tl__desc">{p.desc}</span>
          </span>
        </li>
      ))}
      <li className="af-tl__ph af-tl__ph--after">
        <span className="af-tl__fork">
          <span className="af-tl__forklab">After the term</span>
          {spec.after.map((a) => (
            <span key={a} className="af-tl__opt">
              {a}
            </span>
          ))}
        </span>
      </li>
      <li className="af-tl__axis" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} style={{ gridColumn: `${i + 2} / ${i + 3}` }}>
            {i === 0 ? "Week 1" : i === 12 ? "Week 13" : i + 1}
          </span>
        ))}
      </li>
    </ol>
  )
}

export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="af-steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {steps.map((s, i) => (
        <li key={s.title} className="af-step">
          <div className="af-step__n">{String(i + 1).padStart(2, "0")}</div>
          <div className="af-step__t">{s.title}</div>
          <p className="af-step__b">{s.body}</p>
        </li>
      ))}
    </ol>
  )
}
