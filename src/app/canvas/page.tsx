import type { Metadata } from "next"
import { CopyPrompt } from "@/components/CopyPrompt"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { Button } from "@/components/ds/Button"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { CALENDAR_URL, CANVAS_FILES, CHATGPT_URL, CHEAT_SHEET_URL, INSTALL_PROMPT, PLUGIN_NAME, PLUGIN_URL, TASKS } from "@/lib/canvas-guide"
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

function Video({ n, title }: { n: number; title: string }) {
  return (
    <video className="cg-video" controls playsInline preload="none" poster={`${CANVAS_FILES}/video-${n}.jpg`} aria-label={`Video ${n}: ${title}`}>
      <source src={`${CANVAS_FILES}/video-${n}.mp4`} type="video/mp4" />
    </video>
  )
}

export default function CanvasGuidePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="cg-top">
          <div className="cg-wrap">
            <h1>Canvas with ChatGPT</h1>
            <p className="cg-lead">Turn a syllabus into a Canvas course, or get an old course ready for a new semester. Start with this two-minute setup video.</p>
            <div className="cg-start">
              <Video n={1} title="Connect ChatGPT to Canvas" />
              <div className="cg-copy">
                <h2>Set up in four steps</h2>
                <ol className="cg-needs">
                  <li>
                    <strong>Get the ChatGPT desktop app</strong>
                    <a href={CHATGPT_URL} target="_blank" rel="noopener noreferrer">Get it from chatgpt.com</a>
                  </li>
                  <li>
                    <strong>Switch it to Codex</strong>
                    <span>At the top left, click ChatGPT and choose Codex. Codex is the part of ChatGPT that can make changes in Canvas for you, after you approve them.</span>
                  </li>
                  <li>
                    <strong>Make your Canvas Courses project</strong>
                    <span>Click New project and name it Canvas Courses. Click Add folder, make a new folder named Canvas Courses in your home folder (the one with your name, not Documents or Desktop), and open it. Click Create project, then Trust folder.</span>
                    <span className="cg-alt">Start every Canvas chat in this project. If ChatGPT asks you to create a cloud environment, close that and open this project instead.</span>
                  </li>
                  <li>
                    <strong>Add the Canvas plugin</strong>
                    <Button href={PLUGIN_URL} download={PLUGIN_NAME}>Download the plugin</Button>
                    <span>Leave it in Downloads, and do not unzip it. Start a new chat in your Canvas Courses project and paste this:</span>
                    <CopyPrompt text={INSTALL_PROMPT} />
                    <span className="cg-alt">Or, on the Plugins page, click Add, then Upload plugin archive. Not every account has that option.</span>
                  </li>
                </ol>
                <p className="cg-sheet">
                  Prefer to read? <a href={CHEAT_SHEET_URL} target="_blank" rel="noopener noreferrer">Get the cheat sheet (PDF)</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="cg-next" aria-labelledby="next">
          <div className="cg-wrap">
            <SectionHeader id="next" align="left" title="Once you are set up" lead="In your Canvas Courses project in ChatGPT (Codex), start a new chat, type @, and pick Canvas Course Builder. Then paste one of these prompts." />
            <div className="cg-cards">
              {TASKS.map((t) => (
                <section key={t.id} id={t.id} className="cg-card" aria-labelledby={`${t.id}-title`}>
                  <Video n={t.video} title={t.title} />
                  <h3 id={`${t.id}-title`}>
                    {t.title} <span>{t.length}</span>
                  </h3>
                  <p>
                    {t.first}
                    {t.calendar ? (
                      <>
                        {" "}
                        <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">BYU academic calendar</a> (List View).
                      </>
                    ) : null}
                  </p>
                  <CopyPrompt text={t.prompt} />
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
