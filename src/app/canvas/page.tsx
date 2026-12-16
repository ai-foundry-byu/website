import type { Metadata } from "next"
import { CopyPrompt } from "@/components/CopyPrompt"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { Button } from "@/components/ds/Button"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { CALENDAR_URL, CANVAS_FILES, CHATGPT_URL, CHEAT_SHEET_URL, PLUGIN_NAME, PLUGIN_URL, SAFETY, TASKS } from "@/lib/canvas-guide"
import "./canvas.css"

/**
 * /canvas: how faculty build Canvas courses with ChatGPT. NOT linked from anywhere on the
 * site and excluded from indexing, but public: anyone with the link can open it. That is
 * why nothing here names a person. Content lives in src/lib/canvas-guide.ts.
 */
const DESCRIPTION = "Build a Canvas course from a syllabus, reuse an old class, or move one from Learning Suite, by asking ChatGPT."

export const metadata: Metadata = {
  title: "Canvas with ChatGPT",
  description: DESCRIPTION,
  alternates: { canonical: "/canvas" },
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Canvas with ChatGPT",
    description: DESCRIPTION,
    url: "/canvas",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BYU AI Foundry" }],
  },
}

function Video({ n, title, length }: { n: number; title: string; length: string }) {
  return (
    <div>
      <video className="cg-video" controls playsInline preload="none" poster={`${CANVAS_FILES}/video-${n}.jpg`} aria-label={`Video ${n}: ${title}`}>
        <source src={`${CANVAS_FILES}/video-${n}.mp4`} type="video/mp4" />
      </video>
      <p className="cg-meta">Video {n}, {length}. Captions are on the screen.</p>
    </div>
  )
}

export default function CanvasGuidePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <div className="cg-wrap">
            <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>For faculty</Eyebrow>
            <h1
              className="af-head-dark"
              style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontStretch: "var(--w-plate)", fontSize: "var(--size-h1)", lineHeight: 1.05, letterSpacing: "-0.005em", margin: "14px 0 0" }}
            >
              Canvas with ChatGPT
            </h1>
            <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-on-dark-body)", maxWidth: "60ch", margin: "16px 0 28px" }}>
              Build a course from a syllabus, reuse an old class, or move one from Learning Suite, by asking in plain English. ChatGPT shows you a plan first, and changes Canvas only after you say yes.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Button href={PLUGIN_URL} download={PLUGIN_NAME} size="lg">Download the plugin</Button>
              <Button href={CHEAT_SHEET_URL} download="Canvas with ChatGPT - Quick Start.pdf" variant="outline" size="lg">Get the cheat sheet</Button>
            </div>
          </div>
        </section>

        <section style={{ padding: "64px 24px" }} aria-labelledby="set-up">
          <div className="cg-wrap">
            <SectionHeader id="set-up" align="left" title="Set up once" lead="You need the ChatGPT desktop app, the plugin, and a Canvas key. The video shows each step." />
            <div className="cg-split" style={{ marginTop: "32px" }}>
              <Video n={1} title="Connect ChatGPT to Canvas" length="1:59" />
              <div className="cg-copy">
                <ol className="cg-list">
                  <li>Install the <a href={CHATGPT_URL} target="_blank" rel="noopener noreferrer">ChatGPT desktop app</a>, and sign in to the CES ChatGPT workspace.</li>
                  <li>At the top left of the app, switch from ChatGPT to Codex.</li>
                  <li><a href={PLUGIN_URL} download={PLUGIN_NAME}>Download the plugin</a>. Do not unzip it.</li>
                  <li>Follow the video to add the plugin, make a folder, and connect to Canvas.</li>
                </ol>
                <div className="cg-codex">
                  <p><strong>What is Codex?</strong> It is part of the ChatGPT app. A regular chat answers questions. Codex can also work with files on your computer and, with your approval, make changes in Canvas.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding: "8px 24px 20px" }} aria-labelledby="tasks">
          <div className="cg-wrap">
            <div style={{ paddingBottom: "36px" }}>
              <SectionHeader id="tasks" align="left" title="Then choose what you need" />
            </div>
            {TASKS.map((t) => (
              <section key={t.id} id={t.id} className="cg-task" aria-labelledby={`${t.id}-title`}>
                <h3 id={`${t.id}-title`}>{t.title}</h3>
                <div className="cg-split">
                  <Video n={t.video} title={t.title} length={t.length} />
                  <div className="cg-copy">
                    <p>{t.first}</p>
                    <CopyPrompt text={t.prompt} />
                    {t.calendar ? (
                      <p style={{ margin: "16px 0 0" }}>
                        <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">Open the BYU academic calendar</a>
                      </p>
                    ) : null}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section style={{ padding: "64px 24px", background: "var(--surface-recessed)" }} aria-labelledby="safe">
          <div className="cg-wrap">
            <SectionHeader id="safe" align="left" title="Keep it safe" />
            <ul className="cg-safe">
              {SAFETY.map((x) => (
                <li key={x.lead}><strong>{x.lead}</strong> {x.rest}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
