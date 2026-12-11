/** Numbered steps in a row of hairline boxes (wraps to a column on narrow screens). */
export function StepList({ steps, label }: { steps: { title: string; body: string }[]; label: string }) {
  return (
    <ol className="steps" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s.title} className="steps__item">
          <span className="steps__n">{String(i + 1).padStart(2, "0")}</span>
          <span className="steps__title">{s.title}</span>
          <span className="steps__body">{s.body}</span>
        </li>
      ))}
    </ol>
  )
}

const TIMELINE_ALT =
  "How Foundry Internships matching works. Student: apply online, then choose the partner companies you are interested in; only those companies see your profile. Company: list each internship with its mentor, hours and project, then review the profiles of students interested in your company and say “I’d like to interview.” Both: we email an introduction, the student replies within 24 hours, and the mentor sends the invite for a 30-minute call. The company makes the offer and records it in the app. The student accepts, and their other interviews close."

/**
 * The matching timeline (public/matching-timeline.svg, drawn 2026-12-11): student lane, company lane,
 * and the steps they share. Its labels are too small to read below about 720px, so narrow screens
 * get the numbered steps instead (see .timeline and .timeline-steps in globals.css).
 */
export function MatchTimeline({ steps, label }: { steps: { title: string; body: string }[]; label: string }) {
  return (
    <>
      <figure className="timeline">
        {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, no optimization needed */}
        <img src="/matching-timeline.svg" alt={TIMELINE_ALT} width={1000} height={620} />
      </figure>
      <div className="timeline-steps">
        <StepList steps={steps} label={label} />
      </div>
    </>
  )
}
