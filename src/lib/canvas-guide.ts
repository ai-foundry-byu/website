/**
 * Content for /canvas, the unlisted faculty guide to building Canvas courses with ChatGPT.
 *
 * The videos, plugin and cheat sheet are in a public Supabase bucket, `canvas-guide`
 * (strategy-program repo, migration 103), so a file can be replaced without a deploy and
 * 30 MB of video stays out of this repo. CANVAS_FILES_URL points somewhere else for a
 * local preview; the site needs no environment variable in production.
 */
export const CANVAS_FILES =
  process.env.CANVAS_FILES_URL ?? "https://bvbdpociquymxtuwzgjm.supabase.co/storage/v1/object/public/canvas-guide"

export const PLUGIN_NAME = "Canvas Course Builder.zip"
/** Bump PLUGIN_VERSION with each new zip, so the storage cache cannot serve an older copy. */
export const PLUGIN_VERSION = "0.4.0"
export const PLUGIN_URL = `${CANVAS_FILES}/canvas-course-builder.zip?v=${PLUGIN_VERSION}&download=${encodeURIComponent(PLUGIN_NAME)}`
export const CHEAT_SHEET_URL = `${CANVAS_FILES}/canvas-with-chatgpt-quick-start.pdf`
export const CALENDAR_URL = "https://academiccalendar.byu.edu/"
/** Pasted into a new Codex chat. Codex finds the zip in Downloads (or one dragged into the chat); INSTALL.md inside tells it what to run. */
export const INSTALL_PROMPT = "Install the Canvas Course Builder plugin from the newest Canvas Course Builder zip file in my Downloads folder. Follow INSTALL.md inside it."
export const CHATGPT_URL = "https://chatgpt.com/download"

export type GuideTask = { id: string; video: number; title: string; length: string; first: string; prompt: string; calendar?: boolean }

/** Words in [brackets] are for the reader to replace. */
export const TASKS: GuideTask[] = [
  {
    id: "new-class",
    video: 2,
    title: "Build a new class",
    length: "1:25",
    first: "Put your syllabus in your Canvas Courses folder.",
    prompt: "Build my class from the syllabus in this folder. Here is the blank course: [link to your course]",
  },
  {
    id: "reuse",
    video: 3,
    title: "Reuse a class",
    length: "1:18",
    first: "Copy the new dates from the",
    prompt:
      "Roll my old class over to the new semester, and match it to the new dates. Old course: [link] New course: [link] My class meets [days and times]. Here is the BYU academic calendar: [paste]",
    calendar: true,
  },
  {
    id: "learning-suite",
    video: 4,
    title: "Move from Learning Suite",
    length: "1:22",
    first: "Put your Learning Suite export in your Canvas Courses folder. Copy the new dates from the",
    prompt:
      "Move my Learning Suite class into Canvas, and match it to the new dates. The export file is in this folder. New course: [link] My class meets [days and times]. Here is the BYU academic calendar: [paste]",
    calendar: true,
  },
]
