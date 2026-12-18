import { Eyebrow } from "@/components/ds/Eyebrow"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { TEAM_ROOM } from "@/lib/content"

/**
 * The team room on /students (2026-12-18, from the approved mockup students-team-room): the
 * minimum hours per track, how the room works, and where and when it is open. Two columns that
 * stack below 900px. Styles in globals.css (.tr__*).
 */
export function TeamRoom() {
  const t = TEAM_ROOM
  return (
    <section id={t.id} aria-labelledby="team-room-heading" className="tr">
      <div className="tr__inner">
        <div className="tr__main">
          <Reveal style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <SectionHeader eyebrow={t.eyebrow} title={t.heading} align="left" id="team-room-heading" />
          <p className="tr__lead">{t.lead}</p>
          <table className="tr__table">
            <caption className="sr-only">Minimum team room hours by track</caption>
            <tbody>
              {t.minimums.map((m) => (
                <tr key={m.k}>
                  <th scope="row">{m.k}</th>
                  <td className={m.strong ? "tr__strong" : undefined}>{m.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="tr__points">
            {t.points.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong> {p.body}
              </li>
            ))}
          </ul>
          <a href={t.link.href} target="_blank" rel="noopener noreferrer" className="link-draw tr__link">
            {t.link.label} →
          </a>
          </Reveal>
        </div>
        <div className="tr__card">
          <Reveal>
          <Eyebrow>Where</Eyebrow>
          <span className="tr__room">{t.room}</span>
          <p className="tr__detail">{t.roomDetail}</p>
          <Eyebrow style={{ display: "block", marginTop: "20px" }}>{t.hoursLabel}</Eyebrow>
          <table className="tr__table tr__table--hours">
            <caption className="sr-only">{t.hoursLabel}</caption>
            <tbody>
              {t.hours.map((h) => (
                <tr key={h.days}>
                  <th scope="row">{h.days}</th>
                  <td>{h.times}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="caption tr__note">{t.classNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
