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
export const PLUGIN_URL = `${CANVAS_FILES}/canvas-course-builder.zip?download=${encodeURIComponent(PLUGIN_NAME)}`
export const CHEAT_SHEET_URL = `${CANVAS_FILES}/canvas-with-chatgpt-quick-start.pdf`
export const CALENDAR_URL = "https://academiccalendar.byu.edu/"
export const CHATGPT_URL = "https://chatgpt.com/download"

export type GuideTask = { id: string; video: number; title: string; length: string; first: string; prompt: string; calendar?: boolean }

const OPEN = "Then start a new chat in Codex, type @, pick Canvas Course Builder, and paste this:"

/** Words in [brackets] are for the reader to replace. */
export const TASKS: GuideTask[] = [
  {
    id: "new-class",
    video: 2,
    title: "Build a new class",
    length: "1:25",
    first: `Put your syllabus in your Canvas Courses folder. ${OPEN}`,
    prompt: "Build my class from the syllabus in this folder. Here is the blank course: [link to your course]",
  },
  {
    id: "reuse",
    video: 3,
    title: "Reuse a class next semester",
    length: "1:18",
    first: `Copy the new dates from the BYU academic calendar: choose the year, then List View. ${OPEN}`,
    prompt:
      "Roll my old class over to the new semester, and match it to the new dates. Old course: [link] New course: [link] My class meets [days and times]. Here is the BYU academic calendar: [paste]",
    calendar: true,
  },
  {
    id: "learning-suite",
    video: 4,
    title: "Move a class from Learning Suite",
    length: "1:22",
    first: `In Learning Suite, open Setup, then Export. Put the file in your Canvas Courses folder, and copy the new dates from the BYU academic calendar. ${OPEN}`,
    prompt:
      "Move my Learning Suite class into Canvas, and match it to the new dates. The export file is in this folder. New course: [link] My class meets [days and times]. Here is the BYU academic calendar: [paste]",
    calendar: true,
  },
]

export const SAFETY: { lead: string; rest: string }[] = [
  { lead: "Treat your Canvas key like a password.", rest: "Never paste it into a chat, and never share your Canvas Courses folder." },
  { lead: "Leave out student information.", rest: "No names, NetIDs, or grades." },
  { lead: "Use a regular folder on your computer,", rest: "not one that syncs to the cloud." },
  { lead: "Check every date, then publish the course yourself in Canvas.", rest: "The plugin cannot publish or delete anything." },
  { lead: "Check your exams.", rest: "Partial credit does not come over from Learning Suite." },
]
