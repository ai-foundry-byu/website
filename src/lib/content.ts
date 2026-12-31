/**
 * Every word of site copy lives here, not in the components.
 *
 * The reason is editing. Brandon should be able to change what the site says
 * without reading JSX. If you are adding copy, add it here and render it from a
 * component. If you are changing copy, this is the only file you need to open.
 *
 * Two blocks are VERBATIM and must not be paraphrased, shortened, or improved:
 * MISSION, VISION, and VALUES. They are the decided language, proofed by the
 * team. See _reference/byu-static-site/_internal/brand-kit/voice.md.
 */

/* ────────────────────────────────────────────────────────────
   Naming

   BYU rule: "BYU Marriott School of Business" on first reference,
   "BYU Marriott" after, never "the Marriott School". And never a
   standalone "AI Foundry" without BYU identification, which is why
   the header pairs the two.
   ──────────────────────────────────────────────────────────── */

export const PROGRAM = "AI Foundry"
export const SCHOOL_FULL = "BYU Marriott School of Business"
export const SCHOOL_SHORT = "BYU Marriott"

/**
 * Who the Foundry belongs to inside BYU Marriott (Scott, 2026-10-19). Shown as
 * "A program of" in the hero eyebrow, the footer, and on /about. BYU
 * Information Systems is expected to join as a second entry; adding it here
 * updates every place at once ("BYU Strategy and BYU Information Systems").
 */
export const SPONSOR_LABEL = "A program of"

/** logo: full color for light grounds; logoWhite: one-color white reversal for
 *  navy grounds. Files from the Strategy app (public/images/strat-logo.png). */
export type Sponsor = { name: string; href: string; blurb: string; logo: string; logoWhite: string; width: number; height: number }

export const SPONSORS: Sponsor[] = [
  {
    name: "BYU Strategy",
    href: "https://strategy.byu.edu",
    logo: "/brand/byu-strategy.png",
    logoWhite: "/brand/byu-strategy-white.png",
    width: 1983,
    height: 316,
    blurb:
      "BYU Strategy is the Strategic Management Program at the BYU Marriott School of Business. Its faculty advise the Foundry. Foundry students enroll in STRAT 477R, STRAT 490R or MBA 693R, depending on their option.",
  },
]

export const SPONSOR_NAMES = SPONSORS.map((s) => s.name).join(" and ")

/* ────────────────────────────────────────────────────────────
   Hero
   ──────────────────────────────────────────────────────────── */

/** No trailing period on display lines (site redesign, 2026-12-17). */
export const HERO_STATEMENT = "An AI-native product studio and consultancy"

/** One sentence, by Brandon's decision. It does one job: say whose program this
 *  is, on first reference and in full, per the naming rule above. Anything about
 *  who builds and what ships belongs further down the page, not here. */
/* Not rendered on the home page since 2026-11-26: the bar's BYU Strategy lockup names the program. */
export const HERO_SUPPORT =
  "An experiential learning program of " + SPONSOR_NAMES + " at the " + SCHOOL_FULL + "."

/**
 * The 2026-08 redesign hero (design_handoff_ai_foundry_website, direction 4b).
 * A three-line cast-125 stack with the last line in royal, over one support
 * sentence. HERO_SUPPORT becomes the eyebrow above the stack, so the naming
 * rule still holds; HERO_STATEMENT no longer renders on the landing page but
 * stays the decided one-line description used elsewhere.
 */
/** The headline (Scott, 2026-11-26; it was "Full-stack product builder-consultants."). It names
 *  the two profiles the hero's O lifts out (the Builder and the Consultant); HERO_STATEMENT sits
 *  under it. Builder-consultant is hyphenated, two equal roles; the break comes after the hyphen. */
export const HERO_STACK = ["Builder-", "consultants"]

/** The hero's three doors, one per audience (Scott, 2026-11-26). They replace the two hero
 *  buttons and, on the home page, the bar's own Start a project button. */
/* Redesign 2026-12-17: clients first, one door each to the new audience pages. */
export const HERO_DOORS: { who: string; label: string; href: string }[] = [
  { who: "For clients", label: "Consulting and internships", href: "/clients" },
  { who: "For students", label: "Tracks and how to apply", href: "/students" },
  { who: "For supporters", label: "Give, mentor or join the network", href: "/donors" },
]

/** The closing band's doors, under the purpose (redesign 2026-12-17). */
export const CLOSE_DOORS: { who: string; label: string; href: string }[] = [
  { who: "Students", label: "Apply or learn more", href: "/students" },
  { who: "Clients", label: "Work with us", href: "/clients" },
  { who: "Friends", label: "Stay in touch", href: "/network" },
]

/** The one line under the home hero shapes, a label like the line above the heading (no period). */
export const HOME_HERO_LINE =
  "MBAs and undergraduates, led by faculty from McKinsey, NVIDIA, and AT&T"

/** The lead on /clients (redesign 2026-12-17). */
export const FACULTY_LINE =
  "Led by BYU faculty who came from careers at McKinsey & Company, NVIDIA and AT&T. " +
  "Each team pairs a faculty advisor with BYU MBA students and selected undergraduates."

/** Not currently rendered — removed from the hero by Corbin 2026-08-16;
 *  kept as the decided support line should it come back. */
export const HERO_STACK_SUPPORT =
  "MBA and undergraduate builders shipping production AI systems for real clients."

/** Not rendered. From voice.md; it paired with the Foundry's own vision,
 *  retired 2026-10-19 in favor of BYU Marriott's. */
export const ERA_NARRATIVE =
  "Every general-purpose technology broke a constraint humanity assumed was permanent. Steam freed strength. The internet freed information. AI frees intelligence itself. Each time, an era of abundance followed. The Foundry exists to make sure this one reaches everyone."

/* ────────────────────────────────────────────────────────────
   Project intake brief

   Content is the eleven sections of AI-Foundry-Project-Brief.pdf.
   The page lists what will be asked so a visitor can judge the
   effort before starting; the form itself is embedded, so the
   fields live in the form tool, not in this repo.
   ──────────────────────────────────────────────────────────── */

/**
 * Proof. Deliberately modest, because there is no client work to name yet.
 *
 * Every employer below is traceable to a named person's bio on /about, and that
 * traceability is the entire point: a reader who clicks through can verify it.
 * That makes this biography about our own people rather than a claim of any
 * relationship with those companies.
 *
 *   Google          Nathan McCauley
 *   Deloitte        JD Davenport
 *   National Grid   JD Davenport
 *   Ford            Jorge Beltran
 *   BambooHR        Sophia Strong
 *   Leland          Jordan Faust
 *   Cicero          Tate Stevens
 *   Redo            Brandon Jeppson
 *   Yatta Golf      Abe Bedard
 *
 * Entrata is traceable (Sophia Strong) but left off the headline to keep the
 * sentence readable; Deloitte took its slot as the more recognizable name.
 *
 * Goldman Sachs is deliberately NOT here even though Ella Moore's bio names
 * it: she is an incoming summer analyst, and incoming is not shipped. Same
 * reasoning as Siemens below. It goes up when the internship has happened.
 *
 * The rules matter more than the copy:
 *
 *   - **No logos, ever.** A logo reads as endorsement, and there is no
 *     agreement with any of these companies.
 *   - Never "trusted by", "partners", or "in collaboration with". Those claim a
 *     relationship. "Our builders have shipped at" claims a resume.
 *   - Add a name only when you can point at the person on /about whose
 *     employment backs it. Siemens was proposed and left out for exactly this
 *     reason: nobody on the roster lists it.
 *
 * The Anthropic Claude Partner Network membership is HERE as of 2026-07-29,
 * confirmed by Brandon. It is the strongest of the three because it is an actual
 * organisational relationship rather than a resume, so unlike the employer names
 * it is a claim about AI Foundry itself.
 *
 * Still deliberately NOT here: the Claude Certified Architect certification.
 * voice.md says students "pursue" it, and pursuing is not holding. It goes up
 * when somebody has actually passed and not before, because a false
 * certification claim is worse than having no proof at all.
 *
 * All of this is a placeholder for the real thing. The moment a client agrees
 * to be named, one sentence about shipped work replaces this whole block.
 */
export const BUILDERS_EYEBROW = "The builders"

/**
 * The employer list as data, because the redesign renders it as an
 * auto-scrolling text strip (NameCarousel) as well as a sentence. Names as
 * text, never logos, per the rules above. BUILDERS_HEADLINE is derived so
 * the sentence and the strip can never drift apart.
 */
export const BUILDERS_NAMES = [
  "Google",
  "Deloitte",
  "National Grid",
  "Ford",
  "BambooHR",
  "Leland",
  "Cicero",
  "Redo",
  "Yatta Golf",
]

/** The strip's leading label. Reads as the start of the headline sentence. */
export const BUILDERS_STRIP_EYEBROW = "Our builders have shipped at"

/**
 * OVERRIDE OF THE NO-LOGOS RULE, by Corbin (Director of Marketing),
 * 2026-08-16: the shipped-at strip renders company logos. The rule above
 * ("No logos, ever — a logo reads as endorsement") still stands as the
 * recorded team position; this is a deliberate exception pending team
 * review, kept one change away from reverting (render BUILDERS_NAMES as
 * text again by dropping the logo fields).
 *
 * Files in public/logos/, sourced 2026-08-16 from Wikimedia Commons or
 * the company's own live site assets — current official wordmarks, all
 * validated (no scripts, no external refs). Leland and Redo use
 * currentColor and render black in an <img>; the strip grayscales
 * everything anyway. Same order as BUILDERS_NAMES.
 */
export const BUILDERS_LOGOS: { name: string; logo?: string }[] = [
  { name: "Google", logo: "/logos/google.svg" },
  { name: "Deloitte", logo: "/logos/deloitte.svg" },
  { name: "National Grid", logo: "/logos/national-grid.svg" },
  { name: "Ford", logo: "/logos/ford.svg" },
  { name: "BambooHR", logo: "/logos/bamboohr.svg" },
  { name: "Leland", logo: "/logos/leland.svg" },
  { name: "Cicero", logo: "/logos/cicero.svg" },
  { name: "Redo", logo: "/logos/redo.svg" },
  { name: "Yatta Golf", logo: "/logos/yatta-golf.png" },
]

export const BUILDERS_HEADLINE =
  BUILDERS_STRIP_EYEBROW +
  " " +
  BUILDERS_NAMES.slice(0, -1).join(", ") +
  ", and " +
  BUILDERS_NAMES[BUILDERS_NAMES.length - 1] +
  "."

/* ────────────────────────────────────────────────────────────
   WORK: the /work portfolio, one list.

   Until 2026-11-19 this was two lists on two halves of the page: SHOWCASE
   (four products with screenshots) and TOOLKIT (eleven open-source repos as
   text-only boxes). They are one portfolio now, every card the same shape, shown as two
   sections (see below).

   Honesty rules, carried over from both lists, unchanged:
   - These are products built by Foundry builders, stated as exactly that.
     No client is claimed. When a client agrees to be named (Breckenridge is
     the likely first) it joins this list the same way.
   - No person is named anywhere. This is the Foundry's work, not anyone's
     portfolio.
   - Every blurb states where the build actually is. CareBridge Connect is a
     shipped product that has not yet gone live inside a facility, so its
     status is Onboarding, never Live, and it repeats none of the outcome
     numbers on its own marketing site: those are the product's claims to
     its buyers, not results we have watched.
   - Every repo entry is a public repo under github.com/ai-foundry-byu under
     an open licence, checked against the GitHub API before it was listed.
     All are MIT except the Software Design Canon, CC BY 4.0 because it is a
     curated index rather than code. Each blurb claims nothing its own README
     does not.
   - Agent Team Kit joined the list 2026-12-18 (owner's call). Its repo still
     carries no licence file, so its status is "Public repo", not "Open source".

   status is where the thing is TODAY, not how proud we are of it: Live means
   people use it now, Rolling out means shipped and going into service, Open
   source means a public, licensed repo anyone can install.

   /work shows two sections, each entry once (Scott, 2026-12-09): Products
   (kind Product), then Open-source tools (everything else). Until then it
   had a numbered "Start with these" row of six above a library of all
   fifteen, so six cards appeared twice. `featured` and `line` now serve
   only the home page's three (HOME_WORK); `line` may only shorten the
   full blurb, never add to it.

   Array order is the order on /work. The repos interleave kinds (tool, agent, learning) so their plates, which are
   colored by kind, never stack three of one color in a row.

   Images are 1200x750 (16:10) crops in public/showcase/. The French 80/20
   shot is cropped to the product panel so no account name or personal data
   appears. The CareBridge shot is the marketing hero, whose in-app panel is
   an illustration, so no real PHI can ride along. The marketplace shot is
   its public GitHub Pages catalog.

   Three repos carry a DEMO RUN capture instead of a plate (2026-11-19).
   Each one is the tool actually run from its ai-foundry-byu repo, never a
   mock: claude-bug-squash in its default shadow mode on its own quickstart
   sample repo (no remote, nothing merged), ethos-gate's irreversible_guard
   fed real Claude Code PreToolUse events, and harnessview's UI pointed at a
   small fictional helpdesk harness. Terminal captures are the commands' own
   output, printed verbatim into a Plex Mono frame; the only styling is per
   line. Their alt text says "Demo run". Every other repo renders the
   typographic plate: a screenshot of a README would be furniture.
   ──────────────────────────────────────────────────────────── */

export const WORK_KINDS = ["Product", "Marketplace", "Tool", "Agent", "Course", "Spec", "Reference"] as const
export type WorkKind = (typeof WORK_KINDS)[number]

/** "Public repo" is a public repo with no licence file yet: readable, not open source.
 *  "Rolling out" was "Onboarding" until 2026-12-09, which read as if the Foundry were onboarding. */
export const WORK_STATUSES = ["Live", "Rolling out", "Open source", "Public repo"] as const
export type WorkStatus = (typeof WORK_STATUSES)[number]

export type WorkLink = { href: string; label: string }

export type WorkItem = {
  name: string
  kind: WorkKind
  status: WorkStatus
  blurb: string
  /** Home-page card copy. Shortens `blurb`, adds nothing. */
  line?: string
  /** Home-page rank, 1 first (HOME_WORK only). */
  featured?: number
  /** Stack and topic tags. Kind and status are fields, so never repeat them here. */
  tags: string[]
  /** First link is the primary action on the card. */
  links: WorkLink[]
  /** 16:10 screenshot in public/showcase/. Omit for the typographic plate. */
  image?: string
  /**
   * Alt text, for images that say something the card text does not. Every
   * demo-run capture has one and it starts "Demo run:". Product screenshots
   * leave it out (decorative: the name is right under them).
   */
  imageAlt?: string
  /** Repo slug under github.com/ai-foundry-byu, printed on the plate. */
  repo?: string
}

const GH = "https://github.com/ai-foundry-byu/"

export const WORK_HEADING = "What we've built"

/* /work has no lead under the heading (Scott, 2026-12-09: "Kill this copy"). */

/** /work in two sections, each entry once (Scott, 2026-12-09). Products are the kind
 *  "Product"; everything else is a public repo. */
export const WORK_PRODUCTS_HEADING = "Products"

export const WORK_PRODUCTS_LEAD = "Applications our teams have built and launched."

export const WORK_TOOLS_HEADING = "Open-source tools"

export const WORK_TOOLS_LEAD =
  "Tools we use to build software with AI agents, free on GitHub for anyone to use."

export const WORK_CTA = { label: "See all our work", href: "/work" }

export const WORK: WorkItem[] = [
  {
    name: "WriteGrader (LawGrader for legal writing)",
    kind: "Product",
    status: "Live",
    blurb:
      "Agentic grading for legal and academic writing. It drafts the scores and the margin comments; the instructor decides every final grade.",
    tags: ["Web", "AI grading"],
    links: [
      { href: "https://new.writegrader.com", label: "Visit new.writegrader.com" },
      { href: "https://lawgrader.ai", label: "lawgrader.ai" },
    ],
    image: "/showcase/lawgrader.jpg",
  },
  {
    name: "AI Foundry Marketplace",
    kind: "Marketplace",
    status: "Open source",
    blurb:
      "Installable Claude Code plugins for the way we build: an eight-stage SDLC from requirements to ship, plus QA, guardrails, design, evals and device-testing plugins. Every skill is labeled by how well it has been tested.",
    tags: ["Claude Code", "Plugins", "SDLC"],
    links: [
      { href: "https://ai-foundry-byu.github.io/foundry-marketplace/", label: "Open the catalog" },
      { href: GH + "foundry-marketplace", label: "View repo" },
    ],
    image: "/showcase/foundry-marketplace.jpg",
    repo: "foundry-marketplace",
  },
  {
    name: "CareBridge Connect",
    kind: "Product",
    status: "Rolling out",
    blurb:
      "An AI-native administration system for skilled nursing and acute care. It turns the notes staff already write in the EHR into plain-language updates for approved family members. HIPAA-compliant architecture, with audit logging on every access to patient data. Onboarding its first five facilities.",
    tags: ["Web", "Healthcare"],
    links: [{ href: "https://carebridgeconnect.ai", label: "Visit carebridgeconnect.ai" }],
    image: "/showcase/carebridge-connect.jpg",
  },
  {
    name: "App Feedback Loop",
    kind: "Spec",
    status: "Open source",
    blurb:
      "Open-source build spec for an AI-native feedback widget: one click captures a screenshot and the machine context around it, Claude Code fixes with that context loaded, and the fix commit is reported back to the person who filed it. Built into every app we ship.",
    tags: ["AI-native dev", "Claude Code"],
    links: [{ href: GH + "app-feedback-loop", label: "View repo" }],
    image: "/showcase/app-feedback-loop.jpg",
    repo: "app-feedback-loop",
  },
  {
    name: "French 80/20",
    kind: "Product",
    status: "Live",
    blurb:
      "An AI-native French learning app for web and iPhone, built around the words you actually use and measured progress toward 80% of everyday French.",
    line: "An AI-native French learning app for web and iPhone, built around the words you actually use.",
    tags: ["Web", "iOS app"],
    links: [{ href: "https://french8020.com", label: "Visit french8020.com" }],
    image: "/showcase/french8020.jpg",
  },
  {
    name: "Claude Bug Squash",
    kind: "Tool",
    status: "Open source",
    blurb:
      "Report a bug and an agent triages it, fixes it in an isolated worktree, proves the test goes from red to green, and passes a three-reviewer check before anything can merge. Merging stays off until a person turns it on.",
    tags: ["Claude Code", "Autonomous fixes"],
    links: [{ href: GH + "claude-bug-squash", label: "View repo" }],
    image: "/showcase/claude-bug-squash.jpg",
    imageAlt:
      "Demo run: claude-bug-squash in shadow mode on its quickstart sample repo. The test fails, the tool proposes a one-line fix on a branch and records it without merging, and the same test then passes.",
    repo: "claude-bug-squash",
  },
  {
    name: "Ethos Gate",
    kind: "Tool",
    status: "Open source",
    blurb:
      "Safety hooks for Claude Code agents: they block irreversible commands such as a push, a production deploy or an rm -rf until the action is explicitly verified, block access to credential stores, and gate outbound GitHub actions.",
    tags: ["Agent safety", "Hooks"],
    links: [{ href: GH + "ethos-gate", label: "View repo" }],
    image: "/showcase/ethos-gate.jpg",
    imageAlt:
      "Demo run: ethos-gate's irreversible_guard hook denies git push origin main, allows git status, and allows the push once the command carries VERIFY_OK=1.",
    repo: "ethos-gate",
  },
  {
    name: "Orchestra Agents",
    kind: "Agent",
    status: "Open source",
    blurb:
      "Production patterns for multi-agent systems on Claude: bounded fan-out, a durable message bus, circuit breakers, and best-of-N with an adversarial judge.",
    tags: ["Multi-agent", "Claude API"],
    links: [{ href: GH + "orchestra-agents", label: "View repo" }],
    repo: "orchestra-agents",
  },
  {
    name: "Agent Evals Starter",
    kind: "Course",
    status: "Open source",
    blurb:
      "Learn agent evaluation by running it: a support agent, 24 tasks, code graders, an LLM judge and do-nothing controls, all offline.",
    tags: ["Evals"],
    links: [{ href: GH + "agent-evals-starter", label: "View repo" }],
    repo: "agent-evals-starter",
  },
  {
    name: "Deep Research Agent",
    kind: "Agent",
    status: "Open source",
    blurb:
      "A research agent that searches several sources, finds the gaps in its own answer, argues the other side, and checks each claim before it reports.",
    tags: ["Research"],
    links: [{ href: GH + "deep-research-agent", label: "View repo" }],
    repo: "deep-research-agent",
  },
  {
    name: "Software Design Canon",
    kind: "Reference",
    status: "Open source",
    blurb:
      "A link-checked index of free primary sources on software design and architecture, for builders who want the originals rather than summaries.",
    tags: ["Research", "Learning"],
    links: [{ href: GH + "software-design-canon", label: "View repo" }],
    repo: "software-design-canon",
  },
  {
    name: "Claude Deploy Kit",
    kind: "Tool",
    status: "Open source",
    blurb:
      "The controls a company needs before it lets Claude agents act: one policy checkpoint, a block on destructive commands, an evaluation gate and an audit log that redacts secrets.",
    tags: ["Agent safety", "Enterprise"],
    links: [{ href: GH + "claude-deploy-kit", label: "View repo" }],
    repo: "claude-deploy-kit",
  },
  {
    name: "MCP Judge",
    kind: "Tool",
    status: "Open source",
    blurb:
      "A calibrated LLM judge served over MCP, shipped with the evaluation harness that proves its scores agree with known-good and known-bad examples.",
    tags: ["Evals", "MCP"],
    links: [{ href: GH + "mcp-judge", label: "View repo" }],
    repo: "mcp-judge",
  },
  {
    name: "AI Phone Desk",
    kind: "Agent",
    status: "Open source",
    blurb:
      "Gives agents a phone line through a voice AI that says it is an AI, and dials only after a person approves the exact request.",
    tags: ["Voice"],
    links: [{ href: GH + "ai-phone-desk", label: "View repo" }],
    repo: "ai-phone-desk",
  },
  {
    name: "Harnessview",
    kind: "Tool",
    status: "Open source",
    blurb:
      "Maps a Claude Code project's agents, skills, hooks, MCP servers and settings into one live graph, with broken wiring flagged as an error.",
    tags: ["Claude Code", "Developer tools"],
    links: [{ href: GH + "harnessview", label: "View repo" }],
    image: "/showcase/harnessview-demo.jpg",
    imageAlt:
      "Demo run: harnessview mapping a sample helpdesk harness of three subagents and three MCP servers, with the billing server flagged as an error because its script path does not exist.",
    repo: "harnessview",
  },
  {
    name: "Agent Team Kit",
    kind: "Tool",
    status: "Public repo",
    blurb: "A working setup for building real software with Claude Code agents: one person or a small team directing many agents, from the first mockup to a release.",
    tags: ["Claude Code", "Agents"],
    links: [{ href: GH + "agent-team-kit", label: "View repo" }],
    repo: "agent-team-kit",
  },
]

/**
 * The three on the home page (Scott, 2026-11-27): one product a client can picture buying, one the
 * studio runs every day, one a builder can install. WriteGrader is the WORK entry above (LawGrader
 * is its legal-writing product); its blurb restates its own site (new.writegrader.com). Agent Team
 * Kit is drawn from WORK.
 */
export const HOME_WORK_HEADING = "What we've built"

export const HOME_WORK: WorkItem[] = [
  {
    name: "WriteGrader",
    kind: "Product",
    status: "Live",
    featured: 1,
    blurb: "Rubric grading for papers, slides, exams, and short answers. It drafts the score and the margin comments; the instructor keeps the final say.",
    tags: ["Web", "AI grading"],
    links: [{ href: "https://new.writegrader.com", label: "Visit new.writegrader.com" }],
    image: "/showcase/writegrader.jpg",
  },
  // Agent Team Kit as the library has it, second on the home page
  ...WORK.filter((w) => w.name === "Agent Team Kit").map((w) => ({ ...w, featured: 2 })),
  // French 80/20 as the library has it, third on the home page
  ...WORK.filter((w) => w.name === "French 80/20").map((w) => ({ ...w, featured: 3 })),
]


/**
 * Shipped products only, for any landing-page band. A tool is not proof we
 * can ship for a client, so a band about client-grade work reads from here,
 * never from WORK.
 */
export const PRODUCTS: WorkItem[] = WORK.filter((w) => w.kind === "Product")

/**
 * "Velocity pods" is Brandon's term and is used deliberately. It is internal
 * language, so a first-time visitor will not know what a velocity pod is. The
 * clause after it now does the explaining, which is what makes the term usable
 * here: the reader does not need to know what a pod is to understand that the
 * mix of people is matched to the job.
 *
 * "30 students", not "15 MBAs", per Scott 2026-08-01: the roster now includes
 * the undergraduates, and the count covers the whole program rather than the
 * MBA cohort alone.
 *
 * "30" as a numeral, not spelled out, per Brandon's original call on "15". It
 * is a credibility stat and numerals read as more concrete than words for a
 * number a buyer is meant to weigh. Note that "(Approximately two minutes)"
 * under the quote button is still spelled out, so the site is not internally
 * consistent on this. That is defensible, since one is a claim about scale and
 * the other is an aside about effort, but if it ever gets normalised,
 * normalise it everywhere at once.
 */
export const BUILDERS_DETAIL =
  "Students from a range of disciplines and backgrounds, working in teams of two matched to the expertise your project needs."

/**
 * The section heading on the landing page.
 *
 * It was "Get a quote", which mislabelled the section: nearly all of it is what
 * we build, and only the button at the end is the quote. It also collided with
 * the nav button and the form page, so a visitor met three near-identical
 * labels in one funnel and could not tell whether they had arrived.
 *
 * Now the section is named for its content and the button carries the action.
 */
/**
 * The third ethos item, alongside Scott and the builder experience.
 *
 * Confirmed by Brandon 2026-07-29. Stated as membership and nothing more: no
 * "certified by", no "endorsed by", no "in partnership with Anthropic", because
 * membership in a partner network is what is true and each of those would claim
 * something further. The detail line ties it to what a client gets rather than
 * inventing benefits of the programme that nobody has verified.
 */
export const PARTNER_EYEBROW = "Partner network"

export const PARTNER_HEADLINE =
  "Member of the Anthropic Claude Partner Network."

export const PARTNER_DETAIL =
  "We build on the same frontier tooling we train your team to use."

/** Scott, 2026-11-27: it said "What we build", too close to "What we've built" just above it. */
export const BUILD_HEADING = "How we can help"

/** One plain line under each home section, so the two read as what vs how (2026-12-18). */
export const BUILD_LEAD = "What Foundry teams build."

/**
 * The three things we sell.
 *
 * There used to be a "Three offerings." heading and a paragraph above these
 * explaining that engagements combine them. Both were filler: the cards say it,
 * and counting them for the reader is not information.
 *
 * Every blurb is one plain line. The bullets carry the specifics, so a blurb
 * that also explains costs the reader twice. Language is deliberately
 * unjargoned: no "line-of-business systems", no "B2C" and "B2B" shorthand,
 * because the buyer here may be a small business owner rather than a CTO.
 */
export type Offering = { name: string; blurb: string; points: string[] }

export const OFFERINGS: Offering[] = [
  {
    name: "Full-stack applications",
    blurb: "New web and mobile applications, built from scratch.",
    points: [
      "Customer-facing products",
      "Products you sell to other businesses",
      "Internal tools your own team uses every day",
    ],
  },
  {
    name: "AI integration and orchestration",
    blurb: "AI built into the systems you already run today.",
    points: [
      // "with your data", not "against your data". Against sounds adversarial.
      "Agents and copilots that work with your data",
      "Automations across Slack, Notion, and other tools in your existing stack",
      "Document processing, extraction, routing, and summarization",
    ],
  },
  /* Removed 2026-12-17, restored 2026-12-18 (Scott Murff): not a primary focus, but the Foundry
     still does it for clients who ask. */
  {
    name: "AI enablement and training",
    blurb: "We train your own team to build this way, with the same tools we use.",
    points: [
      "Claude Code, Codex, and frontier agent tooling",
      "Agentic workflow and automation setup",
      "Co-working alongside your staff, then handoff",
    ],
  },
]

/**
 * The Get in touch form on /contact (2026-12-18, from the approved mockup contact-merged): one
 * form, six reasons. It posts to the AI Foundry app's /app/api/contact (Strategy repo,
 * src/app/api/contact/route.ts; the reasons and option keys are its src/lib/contact.ts, so change
 * them there too). "stay" joins the mailing list and sends no message; every other reason is
 * saved and emailed to Scott Murff. /contact?reason=<key> preselects a reason.
 */
export const CONTACT_HEADING = "Get in touch"

export const CONTACT_LEAD =
  "Choose a reason and we will route it to the right person. All information is treated as confidential."

export type ContactReasonKey = "work" | "mentor" | "hire" | "give" | "stay" | "student"

export type ContactReason = {
  key: ContactReasonKey
  label: string
  sub: string
  /** A Carbon icon name from components/ds/Icon. */
  icon: string
  /** Optional checkboxes: key sent to the app, label shown. */
  options?: { label: string; items: { key: string; label: string }[] }
  /** none: no message field. */
  message: "required" | "optional" | "none"
  hint?: string
  /** A line under the fields, with an optional link. */
  note?: { text: string; link?: { label: string; href: string } }
}

export const CONTACT_REASONS: ContactReason[] = [
  {
    key: "work",
    label: "Work with the Foundry",
    sub: "Consulting, internships or AI enablement",
    icon: "enterprise",
    options: {
      label: "Interested in",
      items: [
        { key: "consulting", label: "Foundry Consulting" },
        { key: "internships", label: "Foundry Internships" },
        { key: "enablement", label: "AI enablement" },
        { key: "unsure", label: "Not sure yet" },
      ],
    },
    message: "required",
    hint: "A few sentences about the work and your organization.",
  },
  {
    key: "mentor",
    label: "Mentor, advise or speak",
    sub: "Coach a team, guest lecture, join the advisory board",
    icon: "partnership",
    options: {
      label: "How you would like to help",
      items: [
        { key: "mentor_team", label: "Mentor a student team" },
        { key: "guest_lecture", label: "Guest lecture" },
        { key: "team_room", label: "Visit the team room" },
        { key: "advisory_board", label: "Advisory board" },
      ],
    },
    message: "optional",
    hint: "Anything you would like us to know.",
  },
  {
    key: "hire",
    label: "Hire Foundry students",
    sub: "Full-time roles or internships at your organization",
    icon: "user--follow",
    message: "required",
    hint: "The role, and a link to the posting if you have one.",
  },
  {
    key: "give",
    label: "Give to the Foundry",
    sub: "Support students and the program",
    icon: "favorite",
    message: "optional",
    hint: "What you have in mind.",
    note: { text: "Ways to give to the Foundry:", link: { label: "For donors", href: "/donors" } },
  },
  {
    key: "stay",
    label: "Stay in touch",
    sub: "Updates and event invitations",
    icon: "email",
    message: "none",
    note: { text: "We will add you to the Foundry mailing list. You can unsubscribe anytime." },
  },
  {
    key: "student",
    label: "I am a student",
    sub: "Questions about the options or applying",
    icon: "education",
    message: "required",
    hint: "Your question.",
    note: { text: "Every student fills out one application and chooses an option.", link: { label: "For students", href: "/students" } },
  },
]

/** The confirmation after a successful send: one for the mailing list, one for a message. */
export const CONTACT_CONFIRM = {
  message: { eyebrow: "Message received", title: "We will reply within a few days", detail: "The reply comes to the email address you gave." },
  stay: { eyebrow: "Thank you", title: "You are on the list", detail: "We will add you to the Foundry mailing list. You can unsubscribe anytime." },
}

/** What happens after the form. Three steps, so nobody wonders. Step 2 promised a longer intake
 *  survey until 2026-11-27; there is none (Scott), so it promises only the conversation. */
export const QUOTE_STEPS: { n: number; title: string; detail: string }[] = [
  { n: 1, title: "You send the short form", detail: "Who you are and what you want built." },
  { n: 2, title: "We follow up", detail: "A conversation about what you want built." },
  { n: 3, title: "You get a written scope", detail: "Deliverables and schedule, in writing." },
]

/**
 * The follow-up intake survey: the rest of AI-Foundry-Project-Brief.pdf.
 * Not rendered as form fields on the page. Kept here because it is the spec for
 * the second Google Form, and because it is the record of what the brief asks.
 */
export type IntakeSection = { n: number; title: string; detail: string }

export const SURVEY_SECTIONS: IntakeSection[] = [
  { n: 1, title: "Current process", detail: "The process to replace or improve, step by step. How often it runs, who runs it, hours per week, and where it currently fails." },
  { n: 2, title: "Objectives", detail: "The intended outcome, and one or more measurable success criteria." },
  { n: 3, title: "Users", detail: "Who will use it, their roles and headcount, and their technical proficiency." },
  { n: 4, title: "Scope", detail: "Three to five capabilities required for the initial release, capabilities desired later, and explicit exclusions." },
  { n: 5, title: "Data and integrations", detail: "Where the relevant data lives, which systems it must integrate with, whether access can be provided, and whether sample files are available." },
  { n: 6, title: "Platform", detail: "Target environment, and whether it runs continuously in the background or on demand." },
  { n: 7, title: "Compliance and privacy", detail: "Applicable regulations, sensitive data, and any action that must require human approval." },
  { n: 8, title: "Design references", detail: "Applications you consider well designed and why, and applications you find difficult and why." },
  { n: 9, title: "Budget and ownership", detail: "Budget range, prior attempts and their outcomes, and who owns and is trained on the result." },
  { n: 10, title: "Additional information", detail: "Anything else relevant to scoping the work." },
]

/* ────────────────────────────────────────────────────────────
   Join the network
   ──────────────────────────────────────────────────────────── */

/** The email-only signup on /network (2026-12-18): name and email, sent to the app's
 *  /app/api/contact as reason "stay", the same mailing list as Stay in touch on /contact. */
export const STAY_LEAD = "Employers, alumni, clients and students. Leave your name and email for Foundry updates and event invitations."

/* ────────────────────────────────────────────────────────────
   People

   Roster and headshots carried from the previous site. Roles are as
   recorded there and are pending Brandon's confirmation.
   ──────────────────────────────────────────────────────────── */

/** The /about page opener, from the redesign. BUILDERS_DETAIL is its lead. */
export const ABOUT_EYEBROW = "About us"

export const ABOUT_HEADING = "Our team"

export const ABOUT_LEAD = "Faculty and students of the AI Foundry."

export type Member = {
  name: string
  role: string
  bio: string | null
  linkedin: string
  photo: string
}

export const TEAM: Member[] = [
  { name: "JD Davenport", role: "Student Managing Director", bio: "JD is the Student Managing Director of AI Foundry and a BYU MBA candidate. Before the MBA he was an AI product consultant at Deloitte, then went from Technical PM to Principal at National Grid in about two years, building a cloud portfolio from zero to 500-plus services and an AI-driven pricing engine. He started AI Foundry to give MBAs real reps building and shipping with AI agents.", linkedin: "https://www.linkedin.com/in/jd-davenport/", photo: "/team/jd-davenport.jpg" },
  { name: "Sophia Strong", role: "Undergraduate", bio: "Sophia is a BYU Strategic Management student and a product management intern at BambooHR, with prior product work at Entrata, Leland, and Bankaroo.", linkedin: "https://www.linkedin.com/in/sophia-strong/", photo: "/team/sophia-strong.jpg" },
  { name: "Rachel Moulton", role: "Chief of Staff", bio: "Rachel is involved in healthcare analytics and product management with a background in public health. She's focused on improving healthcare delivery through data and strategy and hopes to drive meaningful change in healthcare outcomes and experiences.", linkedin: "https://www.linkedin.com/in/rachel-moulton", photo: "/team/rachel-moulton.jpg" },
  { name: "Nathan McCauley", role: "Undergraduate", bio: "Nathan is a BYU Strategy and Computer Science student and an associate product manager intern at Google, focused on helping students break into product management.", linkedin: "https://www.linkedin.com/in/nate-mccauley/", photo: "/team/nate-mccauley.jpg" },
  { name: "Corbin Sterling", role: "Director of Marketing", bio: "Corbin is a BYU MBA candidate concentrating in Marketing and Strategy, with a creative background rooted in music and movie production. He is focused on using AI tools to sharpen how brands market and decide what to build next.", linkedin: "https://www.linkedin.com/in/corbinsterling/", photo: "/team/corbin-sterling.jpg" },
  { name: "Ella Moore", role: "Undergraduate", bio: "Ella is a BYU student, president of the BYU Product Management Association, and an incoming summer analyst at Goldman Sachs.", linkedin: "https://www.linkedin.com/in/ella-moore24/", photo: "/team/ella-moore.jpg" },
  { name: "Brandon Jeppson", role: "BYU Products", bio: "Brandon is a BYU MBA ('27) in Product Management, and the VP of Sales at Cougar Strategy Group. He is currently standing up the partnership motion at Redo, and is building AI operating systems to open new revenue channels with leading 3PL and logistics providers.", linkedin: "https://www.linkedin.com/in/bjepp/", photo: "/team/brandon-jeppson.jpg" },
  { name: "Calvin Nickerson", role: "Undergraduate", bio: "Calvin is a Finance student at BYU Marriott and an aspiring management consultant, currently working with Solar Grazing Solutions.", linkedin: "https://www.linkedin.com/in/calvin-nickerson/", photo: "/team/calvin-nickerson.jpg" },
  { name: "Alex Sisk", role: "External Deals", bio: "Alex is an MBA candidate concentrating in Finance with a background spanning commercial real estate, SaaS sales engineering, and entrepreneurship. He is launching a mortgage company with an AI-native operations strategy.", linkedin: "https://www.linkedin.com/in/alex-sisk/", photo: "/team/alex-sisk.jpg" },
  { name: "Jordan Faust", role: "Undergraduate", bio: "Jordan is a BYU Strategic Management student working in AI product management at Leland.", linkedin: "https://www.linkedin.com/in/jordan-faust-5a1028207/", photo: "/team/jordan-faust.jpg" },
  { name: "Abe Bedard", role: "Small-business clients", bio: "Abraham is a strategy-obsessed entrepreneur, BYU MBA ('27), and CEO at Yatta Golf. He grew the brand from scratch to $7M+ in annual revenue. His aims are to build good products, develop talent, and help people enjoy life.", linkedin: "https://www.linkedin.com/in/abraham-bedard/", photo: "/team/abe-bedard.jpg" },
  { name: "Carter King", role: "Undergraduate", bio: "Carter is a Strategy student at BYU and a builder in Sandbox.", linkedin: "https://www.linkedin.com/in/carter-king1/", photo: "/team/carter-king.jpg" },
  { name: "Felix Vivanco Salazar", role: "Alumni Relations", bio: "Felix is a BYU MBA candidate ('27) and a senior mortgage broker at Direct Rate Home Loans, where he leads a team of loan officers. He began his career as an investment banking analyst at Goldman Sachs, later ran multimillion-dollar neurology research at University of Utah Health, and spent a year facilitating microloans for women entrepreneurs across Southeast Asia, the Middle East, and Latin America.", linkedin: "https://www.linkedin.com/in/felix-vivanco/", photo: "/team/felix-vivanco-salazar.jpg" },
  { name: "Tate Stevens", role: "Undergraduate", bio: "Tate is a BYU student, VP of the Management Consulting Association, and an AI solutions architect at Cicero, part of MGT.", linkedin: "https://www.linkedin.com/in/tate-stevens-604299222/", photo: "/team/tate-stevens.jpg" },
  { name: "Dawson Broadbent", role: "Graduate student", bio: "Dawson is a Master of Information Systems Management student at BYU Marriott on the AI track. He builds Workday reports, integrations, and orchestrations for BYU's finance and HR systems, and is building BidForge, a tool that uses Claude Code and vision models to automate estimating for electricians. He coauthored published research on AI for social good (AMCIS 2025).", linkedin: "https://www.linkedin.com/in/dawsonfbroadbent/", photo: "/team/dawson-broadbent.jpg" },
  { name: "Kainoa Shintaku", role: "Undergraduate", bio: "Kainoa is a BYU Marriott student focused on AI architecture and implementation, currently with TechForce Advisors.", linkedin: "https://www.linkedin.com/in/kainoa-shintaku-6b23472a7/", photo: "/team/kainoa-shintaku.jpg" },
  { name: "Jake Healey", role: "AI Tooling", bio: "Jake is a BYU MBA candidate ('27) with an engineering background spanning explosives, precision metrology, and medical devices. He was an explosives engineer at WESCO running drilling and blasting on mine sites, and before that did high-precision measurement work for defense, aerospace, and heavy industry, and quality engineering on medical devices at Innovasis.", linkedin: "https://www.linkedin.com/in/jacobjhealey/", photo: "/team/jake-healey.jpg" },
  { name: "Andrew Bedell", role: "Undergraduate", bio: "Andrew is a BYU Strategy student and a strategy and operations intern at SensorHubb.", linkedin: "https://www.linkedin.com/in/andrewbedell9/", photo: "/team/andrew-bedell.jpg" },
  { name: "Ty Hoagland", role: "Undergraduate", bio: "Ty is a BYU Strategic Management and Economics student and an AI research and implementation intern at Brevium, where he builds automations for revenue operations. He is co-president of BYU's AI in Business bootcamps.", linkedin: "https://www.linkedin.com/in/tyler-hoagland/", photo: "/team/ty-hoagland.jpg" },
  { name: "Sylvan Scott", role: "Thought Leadership", bio: "Sylvan is a BYU MBA candidate ('27) focused on product management and growth systems. At Piano by Pictures Academy he moved from product marketing to Director of Product and Growth, where he lifted onboarding completion 11x, tripled retention, and converted that engagement into $250K a year in high-margin revenue.", linkedin: "https://www.linkedin.com/in/sylvan-j-scott/", photo: "/team/sylvan-scott.jpg" },
  { name: "Chase Clement", role: "Finance", bio: "Chase is an MBA candidate concentrating in Finance with a background in enterprise systems implementation and financial operations. A former Division 1 javelin thrower, he is now launching a mortgage company built on AI-driven automation.", linkedin: "https://www.linkedin.com/in/chase-clement9", photo: "/team/chase-clement.jpg" },
  { name: "John Passey", role: "UX and UI Design", bio: "John is an MBA candidate at BYU Marriott with five years of experience making health insurance easier to understand, navigate, and use.", linkedin: "https://www.linkedin.com/in/johnpassey/", photo: "/team/john-passey.jpg" },
  { name: "Tyler Doman", role: "Education and Training", bio: "Tyler is a BYU MBA ('27) on the entrepreneurship track with a background in strategy and growth. He is pursuing Entrepreneurship Through Acquisition, where he plans to acquire a small business and use AI implementation to professionalize and scale its operations.", linkedin: "https://www.linkedin.com/in/tyler-doman/", photo: "/team/tyler-doman.jpg" },
  { name: "Enoch Councill", role: "Ambassador to Cougar Capital", bio: "Enoch is a BYU MBA candidate and the Director of AI at Cougar Capital, the student-run investment fund, where he builds tools to speed up and sharpen the VC process. Before his MBA he worked in technology implementations, pre-sales, and customer success within B2B SaaS.", linkedin: "https://www.linkedin.com/in/enochcouncill/", photo: "/team/enoch-councill.jpg" },
  { name: "Jorge Beltran", role: "Ambassador to Savage", bio: "Jorge is an MBA candidate at BYU Marriott and a Finance Intern at Ford Motor Company. Previously he led organizations through ERP transformations as a Senior Supply Chain Consultant.", linkedin: "https://www.linkedin.com/in/jorge-u-beltran/", photo: "/team/jorge-beltran.jpg" },
]

/**
 * Faculty advisor. Naming him is the single highest-credibility item on the
 * site, which is also why the title needs to be right. Confirm with Scott
 * before this goes live.
 */
export const FACULTY = {
  name: "Scott Murff",
  role: "Faculty Director",
  detail:
    "Associate Teaching Professor of Strategy at the " +
    SCHOOL_FULL +
    ", and former consultant at McKinsey & Company.",
  /** Verification links — the credibility claim, clickable (2026-08-16). */
  links: [
    { href: "https://marriott.byu.edu/directory/details?id=14373", label: "BYU Marriott directory" },
    { href: "https://www.linkedin.com/in/scottdmurff/", label: "LinkedIn" },
  ],
}

/* ────────────────────────────────────────────────────────────
   Culture

   Since 2026-12-18 the principles mirror Part 1 of the AI Foundry Constitution in the course
   book (four commitments, fourteen principles). The older nine-item list, synthesized from
   Amazon, Bridgewater, McKinsey and Preach My Gospel with per-row credits, is in git history.
   ──────────────────────────────────────────────────────────── */

export const CULTURE_EYEBROW = "Our culture"

export const CULTURE_HEADING = "Who we are"

/** The Foundry's own purpose, verbatim from the course book's Client Service
 *  Selection Policy (students/00-client-selection.qmd). It is the one statement
 *  the Foundry keeps; mission, vision and values are BYU Marriott's.
 *  \u2011 is a non-breaking hyphen so "disciple-leaders" never splits. */
export const PURPOSE =
  "The purpose of the AI Foundry is to develop disciple\u2011leaders who use AI to enhance human flourishing."

export const CULTURE_LEAD =
  "AI Foundry shares the mission, vision, and values of the BYU Marriott School of Business."

export const CULTURE_DOUBLE_CLICK_HEADING = "Our principles"

/** From the AI Foundry Constitution in the course book (students/00-constitution.qmd), Part 1:
 *  four commitments, fourteen principles, each the golden mean between too little and too much
 *  (Scott Murff, 2026-12-18; replaces the older nine-item list). Keep in step with the book. */
export const CULTURE_DOUBLE_CLICK_LEAD =
  "The AI Foundry Constitution adds four commitments. Each principle sits between doing too little and doing too much, the golden mean Aristotle described."

export type Commitment = { title: string; principles: { name: string; mean: string }[] }

export const CULTURE_COMMITMENTS: Commitment[] = [
  {
    title: "Seek truth, and use it well",
    principles: [
      { name: "Act with integrity", mean: "States it plainly, including the part that costs something." },
      { name: "Be discerning", mean: "Tells the person who needs it, in the way they can receive it." },
      { name: "Be courageous", mean: "Challenges, then commits." },
    ],
  },
  {
    title: "Think hard and stay teachable",
    principles: [
      { name: "Be curious", mean: "Asks the question behind the question." },
      { name: "Be rigorous", mean: "Reasons from first principles." },
      { name: "Choose humility", mean: "Asks what they missed, then changes." },
      { name: "Seek personal improvement", mean: "Asks for the critique, then acts on it." },
    ],
  },
  {
    title: "Do great work",
    principles: [
      { name: "Act in faith", mean: "Moves on incomplete information." },
      { name: "Strive for excellence", mean: "Raises the bar, then clears it." },
      { name: "Demonstrate high agency", mean: "Sees the gap and closes it." },
      { name: "Show patience", mean: "Presses where it can move, waits where it cannot." },
    ],
  },
  {
    title: "Make each other better",
    principles: [
      { name: "Respect others", mean: "Listens before answering." },
      { name: "Forgive quickly", mean: "Says it once, then lets it go." },
      { name: "Develop others", mean: "Hands it over and explains the why." },
    ],
  },
]

export const CONSTITUTION_LINK: NavLink = { label: "Read the full Constitution", href: "https://byu-strategy.github.io/ai-foundry/students/00-constitution.html" }

/* ────────────────────────────────────────────────────────────
   Forms

   As of 2026-12-18 /contact (ContactForm) and /network (StayInTouchForm) post to
   the AI Foundry app's /app/api/contact, which writes the Strategy database.
   QuoteForm and /api/quote (the previous site's project_proposals) are gone.
   NetworkForm and /api/network were retired 2026-10-08: joining the network
   is now a Join button into the app (APP_JOIN), where requests wait for
   faculty or a leader. The embedded Google Forms era, including
   the FORMS url map that lived here, is recorded in FORMS.md; the Google
   Forms themselves still exist under aifoundry.byu@gmail.com but nothing on
   the site renders them.

   Since 2026-12-18 the site reads and writes no database of its own: the old
   Supabase project in JD Davenport's account is no longer used, and its
   SUPABASE_URL / SUPABASE_SERVICE_KEY were removed from Vercel. The
   competition routes use the Strategy app's project (APP_SUPABASE_*).
   ──────────────────────────────────────────────────────────── */

/* ────────────────────────────────────────────────────────────
   Navigation

   Every destination below is a page or a section that actually exists.
   Nothing here is a placeholder for a page yet to be built.
   ──────────────────────────────────────────────────────────── */

export type NavLink = { label: string; href: string }

/** A header menu item: a one-line subline under every label, and a Carbon icon on every child item (Overview has none). */
export type NavItem = NavLink & { sub: string; icon?: string }

/** A header menu: an Overview item first (small group label, then "Overview"), then its children. */
export type NavGroup = { label: string; overview: NavItem; items: NavItem[] }

/**
 * The top bar since the redesign (2026-12-17, .mockups/site-2026-12/BUILD-NOTES.md):
 * Clients, Products, Students and About (plain nouns, Scott 2026-12-31), each a menu that starts with an Overview, then Sign in and
 * the Get in touch button. Clients now have a door of their own (/clients), with the two offers,
 * Foundry Consulting and Foundry Internships, under it.
 */
export const NAV_CLIENTS: NavGroup = {
  label: "Clients",
  overview: { label: "Overview", sub: "Consulting and internships compared", href: "/clients" },
  items: [
    { label: "Foundry Consulting", sub: "A scoped outcome", href: "/clients/consulting", icon: "group" },
    { label: "Foundry Internships", sub: "Students on your priorities", href: "/clients/internships", icon: "enterprise" },
    { label: "Data and AI", sub: "Devices and AI accounts", href: "/data", icon: "security" },
    { label: "Examples of our work", sub: "Products and tools", href: "/work", icon: "application--web" },
  ],
}

/** The products the Foundry builds and runs (/products). Each item goes to its section on the page. */
export const NAV_PRODUCTS: NavGroup = {
  label: "Products",
  overview: { label: "Overview", sub: "What the Foundry builds and runs", href: "/products" },
  items: [
    { label: "French 80/20", sub: "Learn French", href: "/products#french-80-20", icon: "language" },
    { label: "Smarter Sheet Music", sub: "Piano arrangements", href: "/products#smarter-sheet-music", icon: "music" },
    { label: "AlbertiCAD", sub: "House design", href: "/products#alberticad", icon: "home" },
    { label: "La Grandville", sub: "Economics app and textbook", href: "/products#la-grandville", icon: "chart--network" },
  ],
}

/** The five options under the two credit loads (2026-12-18, the student guide and the application). */
export const NAV_STUDENTS: NavGroup = {
  label: "Students",
  overview: { label: "Overview", sub: "6 credits or 3 credits, one application", href: "/students" },
  items: [
    { label: "Client work", sub: "6 credits: a consulting team or a Foundry Internship", href: "/students/client-work", icon: "group" },
    { label: "Foundry Product", sub: "3 credits: build the Foundry\u2019s own products", href: "/students/products", icon: "cube" },
    { label: "Your company", sub: "3 credits: build your own company", href: "/students/ventures", icon: "rocket" },
    { label: "Bring your own internship", sub: "3 credits: an internship you already have", href: "/students/bring-your-own", icon: "portfolio" },
    { label: "Partner internship", sub: "3 credits: usually unpaid", href: "/students/partner-internship", icon: "enterprise" },
    { label: "Apply", sub: "One application", href: "/students#apply", icon: "document--add" },
  ],
}

export const NAV_ABOUT: NavGroup = {
  label: "About",
  overview: { label: "Overview", sub: "Who we are", href: "/about" },
  items: [
    { label: "Our team", sub: "Faculty and students", href: "/about#team", icon: "user--multiple" },
    { label: "Our approach", sub: "How the Foundry teaches and works", href: "/approach", icon: "flow" },
    { label: "Examples of our work", sub: "Products and tools", href: "/work", icon: "application--web" },
    { label: "Join the network", sub: "Stay in touch with the Foundry", href: "/network", icon: "network--3" },
    { label: "Donors", sub: "Give to the Foundry", href: "/donors", icon: "favorite" },
  ],
}

export const NAV_GROUPS: NavGroup[] = [NAV_CLIENTS, NAV_PRODUCTS, NAV_STUDENTS, NAV_ABOUT]

/**
 * The footer's pages (redesign 2026-12-17): Roadmap and the October update are off it (both pages
 * were unpublished 2026-12-18 and redirect to /; ROADMAP_* and UPDATE* below are unused), "Host an intern" became For clients, "Our work" became "Examples of our work", and
 * Data and AI follows Legal (SiteFooter adds Get in touch, Legal and Data and AI).
 */
export const NAV_ALL: NavLink[] = [
  { label: "Examples of our work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Our approach", href: "/approach" },
  { label: "Clients", href: "/clients" },
  { label: "Students", href: "/students" },
  { label: "About us", href: "/about" },
  { label: "Join the network", href: "/network" },
  { label: "Donors", href: "/donors" },
]

/**
 * Every "Start a project" button and link became Get in touch (2026-12-17), and all of them go to
 * the contact form at /contact (it was /quote until 2026-12-18; /quote redirects). The home page's offerings anchor (/#quote) is no longer a
 * destination: the bar's button goes straight to the form.
 */
export const NAV_CTA: NavLink = { label: "Get in touch", href: "/contact" }

/**
 * The app at aifoundry.byu.edu/app (the Strategy repo, served here by the /app
 * rewrite in next.config.ts). The header's door, AccountMenu, and the network
 * page's Join button go here. One join for everyone: the address someone joins
 * with decides where they land (Strategy repo, docs/LOGIN-DOOR.md).
 */
export const APP_SIGN_IN = "/app/login"
export const APP_JOIN = "/app/join"
export const APP_HOME = "/app"
export const APP_PROFILE = "/app/profile"
export const APP_SIGN_OUT = "/app/auth/signout"

export const QUOTE_CTA: NavLink = { label: "Get in touch", href: "/contact" }

/* ────────────────────────────────────────────────────────────
   Roadmap

   What the program is building, in three phases, at /roadmap.

   The counts on that page are NOT here: they are read live from the
   database at request time (see src/lib/roadmap-stats.ts). Only the
   things a human decides live in this file. That split is the whole
   point of the page. A number nobody has to remember to update cannot
   go stale, and a phase status nobody can fake cannot be optimistic.

   So: if you are tempted to hardcode a count below, read the stat from
   the database instead. If it is not in the database yet, leave the
   item without a stat rather than typing a number that will rot.
   ──────────────────────────────────────────────────────────── */

export const ROADMAP_EYEBROW = "Roadmap"

export const ROADMAP_HEADING = "What we are building, and where it stands."

export const ROADMAP_LEAD =
  "Three phases, in order. The counts on this page are read from our own systems each time it loads, so what you see is the current number and not a figure from the last time somebody updated a slide."

/** The cert goal. Referenced by the page for its progress bar. */
export const CERT_GOAL = 10

/**
 * The contract target, and the date it is measured on.
 *
 * Deliberately NOT rendered on the public roadmap. It is the internal wall
 * metric, and a prospective client reading the current number against it
 * would be the most expensive sentence this site could publish. It lives on
 * the gated operating view instead.
 */
export const CONTRACT_GOAL = 20
export const CONTRACT_DEADLINE = "2026-09-01"

/**
 * `stat` names a field on the live stats object, so the number is read
 * rather than written. `null` means the item has no number yet, which is
 * honest and preferable to inventing one.
 *
 * `status` is the one genuinely hand-maintained field on this page. It is
 * a judgement, not a measurement, so it cannot be derived. Keep it honest:
 * "live" means a visitor can use it today, "active" means work is
 * happening this month, "planned" means it is agreed but not started.
 */
export type RoadmapStatus = "live" | "active" | "planned"

export type RoadmapItem = {
  name: string
  detail: string
  status: RoadmapStatus
  /** Field on the live stats object, and the caption to read it under. */
  stat?: { field: string; caption: string }
  /** Renders a progress bar toward CERT_GOAL instead of a plain count. */
  goal?: boolean
}

export type RoadmapPhase = {
  n: number
  title: string
  subtitle: string
  items: RoadmapItem[]
}

export const ROADMAP: RoadmapPhase[] = [
  {
    n: 1,
    title: "Foundation",
    subtitle: "Identity, leadership, and credentials",
    items: [
      {
        name: "Mission, brand, and website",
        detail:
          "Mission and vision decided and proofed. This site is live on the BYU domain, with the proposal and network forms writing to our own database.",
        status: "live",
      },
      {
        name: "Claude Architect certification",
        detail:
          "The cohort certifies on the frontier agent tooling we build with. Leadership first, then out to the wider roster.",
        status: "active",
        goal: true,
      },
      {
        name: "Advisory board",
        detail:
          "Senior advisors across AI, venture, and industry, recruited to advise the program.",
        status: "active",
        stat: { field: "advisoryBoard", caption: "confirmed" },
      },
      {
        name: "Founding partners",
        detail:
          "Organizations committing project work, mentorship, and access to the cohort.",
        status: "active",
      },
    ],
  },
  {
    n: 2,
    title: "Community",
    subtitle: "Reach, presence, and the first events",
    items: [
      {
        name: "Reaching the BYU Marriott cohort directly",
        detail:
          "Reaching MBAs through the channels the school already runs, rather than waiting for them to find the program.",
        status: "active",
      },
      {
        name: "The network",
        detail:
          "Alumni, faculty, founders, and builders who want the digest, the events, or first access to the cohort when they are hiring.",
        status: "active",
        stat: { field: "network", caption: "people in the network" },
      },
      {
        name: "Marketing and LinkedIn",
        detail:
          "Building the program's presence across BYU Marriott and the wider AI and venture community.",
        status: "active",
        stat: { field: "linkedinFollowers", caption: "followers" },
      },
      {
        name: "Client project pipeline",
        detail:
          "Scoping inbound work from this site and staffing each project with a team of two builders.",
        status: "active",
      },
      {
        name: "Launch party",
        detail:
          "The public launch, bringing the network, the advisory board, and the founding partners into one room.",
        status: "planned",
      },
      {
        name: "MBA case competition",
        detail:
          "A low-stakes AI case competition for BYU MBAs. It builds the culture and identifies the builders worth recruiting.",
        status: "planned",
      },
    ],
  },
  {
    n: 3,
    title: "Programs",
    subtitle: "Competition, conference, and scale",
    items: [
      {
        name: "Competitive product competition",
        detail:
          "A high-stakes AI product competition with a real judging panel and partner sponsors.",
        status: "planned",
      },
      {
        name: "School-wide hackathon",
        detail:
          "BYU-wide and cross-disciplinary. Mixed teams shipping something that runs, in a weekend.",
        status: "planned",
      },
      {
        name: "Conference",
        detail:
          "Speakers, demos, and a recruiting showcase. Whether it runs in the fall alone or in both semesters is still open.",
        status: "planned",
      },
    ],
  },
]

/** Under the counts. Says where they came from, so nobody has to ask. */
export const ROADMAP_STATS_NOTE =
  "Read from our own systems when this page loaded."

/**
 * The roadmap, linked from the footer only.
 *
 * Deliberately not a fourth item in the top bar. SPEC.md fixes that bar at
 * two tabs plus the action, and the roadmap is a page you go looking for
 * rather than one that should compete with "Request a proposal" for a
 * first-time visitor's attention.
 */
export const ROADMAP_LINK: NavLink = { label: "Roadmap", href: "/roadmap" }

/**
 * The monthly update one-pager, at /update. Footer only, on the roadmap
 * precedent: it exists so an advisor email can link to it, not to compete
 * with the top bar for a first-time visitor.
 */

/**
 * The Foundry's LinkedIn company page. Footer only, as a text link (the
 * no-logos rule covers social marks too). External, so it opens in a new tab.
 */
export const LINKEDIN_LINK: NavLink = { label: "LinkedIn", href: "https://www.linkedin.com/company/ai-foundry-byu/" }

/* ────────────────────────────────────────────────────────────
   The update, at /update

   PUBLIC and indexable, unlike /board and /brief. It carries the same
   one-pager the advisors get by email, so nothing on it may be more
   private than that email: program-level counts only, no names beyond
   the faculty director the image already credits, no contact details.

   The image and PDF are built outside this repo (ai-foundry domain state,
   infographic/build.py) and copied into public/update/ with the month in
   the filename, so an old email's PDF link keeps resolving after the page
   moves on to the next month. To publish a new month: drop the new pair
   in public/update/, then change UPDATE below. Every number in the text
   here must already appear in the image.
   ──────────────────────────────────────────────────────────── */

export const UPDATE = {
  month: "October 2026",
  title: "AI Foundry update, October 2026",
  lead:
    "The one-page update we send our advisory board: where the program stands this month, what is coming up, and where an introduction would help most.",
  image: {
    src: "/update/ai-foundry-update-2026-10.png",
    width: 1632,
    height: 2112,
    alt:
      "AI Foundry advisory board report, October 2026. 166 network members, 315 LinkedIn followers, 30 students this fall (15 MBAs and 15 undergraduates), 20 clients (8 paying and 12 pro bono), and $50K in revenue. 14 advisory board members, ranging from Anthropic and Pelion Venture Partners to BCG X. AI Foundry is a member of Anthropic's Claude Partner Network. The page also charts network and follower growth, shows progress against the roadmap, lists what is coming up, and names the ways advisors can help.",
  },
  pdf: {
    href: "/update/ai-foundry-update-2026-10.pdf",
    filename: "ai-foundry-update-2026-10.pdf",
  },
  stats: [
    { value: "166", label: "Network members" },
    { value: "315", label: "LinkedIn followers" },
    { value: "30", label: "Students: 15 MBAs, 15 undergrads" },
    { value: "20", label: "Clients: 8 paying, 12 pro bono" },
    { value: "$50K", label: "Revenue" },
    { value: "14", label: "Advisory board members" },
  ],
  board: "Our advisors range from Anthropic and Pelion Venture Partners to BCG X, and AI Foundry is a member of Anthropic's Claude Partner Network.",
} as const

/** Footer label names the month, so an old update never reads as "latest" (2026-12-09). */
export const UPDATE_LINK: NavLink = { label: UPDATE.month + " update", href: "/update" }

/* ────────────────────────────────────────────────────────────
   Donors, at /donors

   A thank-you page, not a solicitation. Modeled on real honor rolls
   (MIT Chemical Engineering's FY25 donor list, UGA's Honor Roll of
   Donors, BYU Marriott's own giving page): state the criteria, name
   the fund, stop.

   TWO STANDING RULES, both deliberate:

   1. No gift amounts, and no figures an amount can be computed from
      (seat counts, headcounts, per-unit quantities). A derivable proxy
      is not a policy. The reason is donor two, not donor one: once a
      much larger gift is listed, implicit magnitudes turn the roll into
      a public ranking and the founding donor sits at the bottom of a
      list they started.
   2. Nobody is listed without written permission. Ken Palmer's consent
      for both the naming and the listing is on file, 2026-08-25.

   Say what the gift is FOR. The purpose is what makes the page worth
   reading; the arithmetic is what makes it awkward.
   ──────────────────────────────────────────────────────────── */

export type Donor = {
  /** Year of the gift, as displayed. */
  year: string
  /** Exactly as the donor asked to be named. Never reformat this. */
  name: string
  /** The named fund the gift established. */
  fund: string
  /** Founding donor: the first gift to the program. A status, not a tier. */
  founding?: boolean
}

export const DONORS_EYEBROW = "Giving"
export const DONORS_HEADING = "Donors"
export const DONORS_LEAD =
  "The AI Foundry exists because of the generous support of alumni and friends of the " +
  SCHOOL_FULL +
  ". Thank you for making this experiential learning program possible."

/** The founding entry, given its own plate above the list. */
export const FOUNDING_DONOR = {
  eyebrow: "Founding donor",
  name: "Tiffany and Ken Palmer",
  fund: "The Tiffany and Ken Palmer Frontier Cohort",
  detail:
    "The first gift to the AI Foundry. It funds enterprise AI tooling for the student " +
    "builders of the Tiffany and Ken Palmer Frontier Cohort, who use it to ship " +
    "production software for Foundry clients.",
  /** Established, not Given: the name carries forward to the next cohort. */
  established: "August 2026",
  supports: "Enterprise AI tooling for student builders",
}

export const DONORS: Donor[] = [
  {
    year: "2026",
    name: "Tiffany and Ken Palmer",
    fund: "The Tiffany and Ken Palmer Frontier Cohort",
    founding: true,
  },
]

export const GIVE_HEADING = "Make a gift"
export const GIVE_LEAD =
  "Gifts are designated to the AI Foundry at the " +
  SCHOOL_FULL +
  " and are tax deductible as allowed by law. Donors choose what the gift funds and " +
  "receive a report on the work it supported."

/**
 * The giving link routes through Philanthropies. The designation is titled
 * the Strategy Student Support Fund because the AI Foundry is administered
 * by the Strategy program — a donor who clicks through sees a word they did
 * not expect, so the page says so before they can wonder.
 */
export const GIVE_URL =
  "https://give.churchofjesuschrist.org/campaigns/81183/donations/new?designation_id=30124393"

export const GIVE_ONLINE = {
  heading: "Give online",
  detail:
    "Any amount, processed by the Philanthropies Department of The Church of Jesus " +
    "Christ of Latter-day Saints. The AI Foundry is administered by the Strategy " +
    "program, so the gift is designated to the Strategy Student Support Fund and " +
    "reaches the Foundry. Donor statements are available through the giving portal.",
  cta: "Give to the AI Foundry",
}

export const GIVE_CONTACT = {
  heading: "Talk with someone",
  detail: "To discuss what a gift could support, please reach out.",
  name: "Scott Murff, Faculty Director, AI Foundry",
  email: "scott.murff@byu.edu",
}

/* Donors lives in NAV_ABOUT (see Navigation above), so the footer picks it
   up through NAV_ALL rather than a separate link. */

/* ────────────────────────────────────────────────────────────
   Our approach (/approach) and For students (/students)

   Added 2026-10-15. The source of truth for the curriculum is the course
   books, and this copy follows them: the Builder axes and their one-line
   definitions from the MSB 341 book (byu-strategy/product-management,
   index.qmd), the Consultant axes from the Foundry book's Developmentship
   page, and the classes, pathways, commitment and what students receive from
   the Foundry book's "The Builder and the Consultant"
   (byu-strategy/ai-foundry, students/06-builder-and-consultant.qmd). When an
   axis is renamed there, rename it here.
   ──────────────────────────────────────────────────────────── */

export type Axis = { name: string; detail: string }

export const APPROACH_EYEBROW = "Our approach"

export const APPROACH_HEADING = "We train full-stack product builder-consultants"

export const APPROACH_LEAD =
  "A builder makes software products. A builder-consultant makes them " +
  "for a client, which also takes judgment, ownership of the outcome, communication, " +
  "and collaboration."

/* The O*NET role map on /approach (Scott, 2026-12-20). Data: src/lib/role-map.json, exported by
   build_plot_rigor_builder_consultant.py in the Strategy lab notebook
   (program/onet/scoring/scoring_v5/info_session_chart, method in its DECISIONS.md). */
export const ROLE_MAP_ANCHOR = "builder-consultant"
export const ROLE_MAP_EYEBROW = "Where the role sits"
export const ROLE_MAP_HEADING = "A builder-consultant needs a product manager's rigor and a consultant's influence"
export const ROLE_MAP_LEAD =
  "Each grey dot is one of 894 occupations in O*NET, the U.S. Department of Labor's occupational " +
  "database, placed by how much its work calls for problem-solving rigor and for influence. The " +
  "builder-consultant combines the rigor of a product manager with the influence of a management consultant."
export const ROLE_MAP_SOURCE = { label: "O*NET 30.2", href: "https://www.onetcenter.org/database.html" }
export const ROLE_MAP_NOTE =
  "Rigor averages 19 reasoning and technical elements; influence averages 17 communication, persuasion " +
  "and leadership elements. Product manager averages four occupations, since O*NET has no single code " +
  "for it. The builder-consultant is the Foundry's target profile, not an O*NET occupation: a product " +
  "manager's rigor and a management consultant's influence."
export const ROLE_MAP_LINK_LABEL = "Where the builder-consultant sits"
/** One line in the /clients hero, under the lead. */
export const CLIENT_PROFILE_LINE = "Every team builds the product and does the client work."
export const CLIENT_PROFILE_LINK = "See the builder-consultant profile"

export const TOOLKITS_EYEBROW = "Two toolkits"

export const TOOLKITS_HEADING = "The Builder and the Consultant"

/** Listed in the order the Build course teaches them. The diagram places
 *  them around the hexagon by BUILDER_RING, below. */
export const BUILDER_AXES: Axis[] = [
  { name: "Discovery", detail: "What to build, for whom, and whether you should." },
  { name: "Design", detail: "What people see, and how they move through it." },
  { name: "Application Architecture", detail: "How it is structured, shipped, and kept safe." },
  { name: "AI Systems", detail: "How the models work, and why they behave the way they do." },
  { name: "Agentic Workflow", detail: "Building with AI agents, and building agents into the product." },
  { name: "Launch and Learn", detail: "How people find it, and whether it worked." },
]

/** Clockwise from the right-hand corner, matching the course books' figure. */
export const BUILDER_RING = [
  "Design",
  "Launch and Learn",
  "AI Systems",
  "Application Architecture",
  "Agentic Workflow",
  "Discovery",
]

export const BUILDER_MEASURE =
  "Students rate themselves on all six at the start of the semester and again at its end, " +
  "and get their own profile back both times."

export const CONSULTANT_AXES: Axis[] = [
  { name: "Judgment", detail: "Solving the right problem, and saying what the facts support." },
  { name: "Ownership", detail: "Moving the work forward without being asked, and answering for the result." },
  { name: "Communication", detail: "Updates, decks, and memos the reader understands the first time." },
  { name: "Collaboration", detail: "Whether teammates and clients trust you, and want you on the next engagement." },
]

/** Clockwise from the top corner. */
export const CONSULTANT_RING = ["Judgment", "Communication", "Ownership", "Collaboration"]

export const CONSULTANT_MEASURE =
  "Students do not rate themselves on these four. The faculty advisor, teammates, and " +
  "clients rate what they saw, at midterm and at the end of each term."

/* The O in the logo is the two toolkits: the hexagon is the Builder profile, the diamond cut out of
   it the Consultant profile. The home hero lifts them out of the mark after the blueprint build
   (HeroProfiles); /approach draws each above its toolkit (ToolkitDiagram). */
export const BUILDER_TITLE = "The Builder"

export const CONSULTANT_TITLE = "The Consultant"

export const PEDAGOGY_EYEBROW = "Our pedagogy"

export const PEDAGOGY_HEADING = "Two classes, then real work"

export const PEDAGOGY_STEPS: { title: string; blurb: string; points: string[] }[] = [
  {
    title: "1. Build",
    blurb: "Students build their own product with AI coding agents and practice the Builder and Consultant skills.",
    points: ["STRAT 325 · MSB 341 · MBA 693R", "Or test in with the take-home case and entrance exam"],
  },
  {
    title: "2. The Foundry Lab",
    blurb:
      "Every Foundry student attends, on every option: AI news, a faculty or guest lecture, then " +
      "student reports, demos and team deep dives. Here they learn the Consultant skills and apply " +
      "the Builder skills to their own work.",
    points: ["STRAT 477R, STRAT 490R or MBA 693R, by option", "Tuesdays and Thursdays, 9:30 to 10:45 AM"],
  },
  {
    title: "3. Client engagements",
    blurb:
      "An engagement runs 13 weeks, one semester, and starts in January or September. A team " +
      "is typically one MBA and one undergraduate with a faculty advisor, and each student " +
      "works 20 hours a week. The client runs the software, and it ships under the students' names. " +
      "Students on 3 credits apply the same skills to a Foundry Product, their own company or an internship.",
    points: ["13 weeks, one semester", "A faculty advisor on every engagement"],
  },
]

export const PEDAGOGY_PRINCIPLES: { title: string; body: string }[] = [
  {
    title: "Teams cover the toolkit together",
    body:
      "Nobody arrives strong on all six Builder skills. We staff teams so the team covers " +
      "all six, even when no single member does.",
  },
  {
    title: "Responsibility follows what a student has shipped",
    body:
      "A student's record decides what they own on a team: shadowing a project, " +
      "contributing a piece a teammate reviews, or owning a workstream the client sees their " +
      "name on.",
  },
  {
    title: "We teach how the parts work",
    body:
      "We teach the building blocks of AI software and how they combine. The tools change " +
      "every few months; the building blocks change slowly.",
  },
  {
    title: "Other people rate the Consultant skills",
    body:
      "Students assess their own Builder skills. Judgment, ownership, communication, and " +
      "collaboration are rated by the people who worked with them, including the client.",
  },
]

export const APPROACH_CULTURE_LINK: NavLink = { label: "How we operate", href: "/about" }

export const APPROACH_CLIENT_HEADING = "What this means for your project"

export const APPROACH_CLIENT_LEAD =
  "The students on your project are rated on judgment, ownership, communication, and " +
  "collaboration, and part of that rating comes from you."

/* For students ─────────────────────────────────────────────── */

/** The Foundry course book, published to GitHub Pages from byu-strategy/ai-foundry. */
export const HANDBOOK_URL = "https://byu-strategy.github.io/ai-foundry/"

/** The Builder self-assessment (Google Form under aifoundry.byu@gmail.com),
 *  the same link the course book publishes. */
export const SELF_ASSESSMENT_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeQoRRuXASRW2GOi5EOUdnP5-YDpFpkUu48AmqyiRoGbUn8Vw/viewform"

export const STUDENTS_EYEBROW = "For students"

export const STUDENTS_HEADING = "6 credits or 3 credits"

export const STUDENTS_LEAD =
  "Every student fills out one application and chooses 6 credits or 3 credits. " +
  "Applications for Winter 2027 close December 31."

export const JOIN_EYEBROW = "How to get in"

export const JOIN_HEADING = "How to apply"

/** Scott, 2026-12-09: anyone can test in by completing the full application. Scott, 2026-12-11:
 *  students who took the foundation course skip the case and the exam, and still give a reference. */
export const WAYS_IN: { title: string; blurb: string }[] = [
  {
    title: "Take a course with Professor Murff",
    blurb:
      "Students who took MSB 341 in Fall 2026, or STRAT 490R in Fall 2025 or Winter 2026, skip the " +
      "take-home build case and the entrance exam, and still give one reference. Fall 2026 Foundry " +
      "members also skip the reference.",
  },
  {
    title: "Test in",
    blurb:
      "No course needed. Complete the full application, including the take-home build case " +
      "and the entrance exam.",
  },
]

/**
 * Foundry leadership (Scott, 2026-12-02; the application's LEADERSHIP, checked 2026-12-09):
 * nine unpaid roles for second-year MBAs of any track, in addition to their Foundry option, all
 * reporting to Professor Murff. Plan for 3 to 5 hours a week; attending the Lab is required (Scott, 2026-12-18). Leaders enroll in Strategy Leadership Lab, STRAT 490R-003; an
 * MBA section is being created (Scott, 2026-12-09), so the page says so without a number.
 */
export const LEADERSHIP_EYEBROW = "For second-year MBAs"

export const LEADERSHIP_HEADING = "Leadership roles"

export const LEADERSHIP_LEAD =
  "Second-year MBAs on any option can also apply to lead the Foundry itself. A leadership role " +
  "is in addition to your Foundry option: plan for 3 to 5 hours a week on top of it. Leadership " +
  "roles are unpaid and report to Professor Murff."

export const LEADERSHIP_LAB = {
  title: "Strategy Leadership Lab",
  detail: "STRAT 490R-003 · 1.5 credits · Thursdays, 11:00 AM to 12:15 PM. An MBA section is being added.",
  blurb: "Every leader must attend, every Thursday. The Student Managing Director runs the weekly leadership meeting in it.",
}

export const LEADERSHIP_LEAD_ROLE = {
  role: "Student Managing Director",
  detail: "Leads the Thursday Leadership Lab and sets the leadership team's weekly priorities.",
}

export const LEADERSHIP_ROLES: { role: string; detail: string }[] = [
  { role: "Partnerships", detail: "Finds organizations that could become clients or internship hosts." },
  { role: "Operations and Finance", detail: "The budget and day-to-day operations." },
  { role: "Delivery Quality", detail: "Checks in with each client and runs the client feedback survey." },
  { role: "Member Experience", detail: "Member interviews and surveys, peer feedback, culture and gear." },
  { role: "Alumni Relations", detail: "Alumni, the advisory board, donors, grants and sponsors." },
  { role: "Recruiting and Onboarding", detail: "Who applies, who gets in, and getting them productive." },
  { role: "Brand and Marketing", detail: "The brand, the website, the newsletter, LinkedIn and case studies." },
  { role: "Events", detail: "The hackathon, speakers, information sessions and the case competition." },
]

/** The two ways in meet at one application (drawn on /students). */
export const APPLICATION_STEP = {
  title: "One application",
  points: ["Profiles: GitHub, LinkedIn, resume", "Take-home case, entrance exam and one reference"],
}

export const TRACK_STEP = { title: "Your option", points: ["6 credits: client work", "3 credits: a Foundry Product, your company, or an internship"] }

/** One class period, Tuesday and Thursday, 9:30 to 10:45 AM, the same plan both days (Scott,
 *  2026-12-03; the application's wording). Minutes add to 75. */
export const CLASS_PERIOD_HEADING = "A class period"

export const CLASS_PERIOD: { minutes: number; label: string }[] = [
  { minutes: 10, label: "AI news and announcements" },
  { minutes: 30, label: "Faculty or guest lecture" },
  { minutes: 35, label: "Student reports, demos, and deep dives with teams" },
]

/**
 * Course numbers change in Fall 2027 (Scott, 2026-12-09: "there is a winter 2027 answer and a
 * fall 2027 answer"). Winter 2027 is what the application and AIM say. Fall 2027 is the CourseDog
 * filing (program/curriculum/coursedog-f2027): STRAT 435 replaces MSB 341, STRAT 437 replaces
 * MSB 342, and the Foundry runs as STRAT 477R AI Product Practicum, variable 3 to 6 credits.
 * STRAT 475R was withdrawn 2026-11-09. MBAs take both the foundation course and the Foundry as
 * MBA 693R for now (Scott, 2026-12-09); all four tracks are the one class, and the MBA version
 * is also variable 3 to 6 credits.
 */
export const COURSES_HEADING = "Course numbers"

export const COURSES_TERMS: { term: string; note?: string; rows: { label: string; value: string }[] }[] = [
  {
    term: "Winter 2027",
    rows: [
      { label: "Foundation course", value: "MSB 341 (MBAs: MBA 693R-021)" },
      { label: "6 credits: client work", value: "Graduate students: MBA 693R. Undergraduates: STRAT 490R or STRAT 477R, confirmed before registration" },
      { label: "Foundry Product", value: "STRAT 490R-005 for undergraduates, MBA 693R-023 for MBAs, 3 credits" },
      { label: "Your company", value: "STRAT 477R (graduate students: MBA 693R), 3 credits" },
      { label: "Bring your own internship", value: "STRAT 477R, 3 credits" },
      { label: "Partner internship", value: "STRAT 477R, 3 credits" },
      { label: "Leadership roles (MBAs)", value: "STRAT 490R-003 Strategy Leadership Lab, 1.5 credits; MBA section being added" },
      { label: "Lecture series (optional)", value: "MSB 342" },
    ],
  },
  {
    term: "Fall 2027",
    note: "STRAT numbers pending university approval.",
    rows: [
      { label: "Foundation course", value: "STRAT 435 Product Management with AI (MBAs: MBA 693R)" },
      { label: "Every Foundry option", value: "STRAT 477R AI Product Practicum, 3 to 6 credits (MBAs: MBA 693R, also 3 to 6 credits)" },
      { label: "6 credits: client work", value: "6 credits, required" },
      { label: "Lecture series (optional)", value: "STRAT 437 Product and AI Lecture Series" },
    ],
  },
]

/**
 * Winter 2027 tracks and lanes, as the application at /app/apply states them (Strategy repo,
 * src/lib/practice/application.ts: TRACK_GROUPS and PARTICIPATION, checked 2026-12-09). Each
 * track has an MBA lane and an undergraduate lane; the role titles are the application's.
 * Change them there first, then here. No wage amounts: only the application states them.
 */
export const APPLY_URL = "/app/apply"

export const TRACKS_EYEBROW = "Winter 2027"

export const TRACKS_HEADING = "Options"

export const TRACKS_LEAD =
  "Open to second-year MBAs and undergraduate juniors and seniors. Every option meets in class on " +
  "Tuesdays and Thursdays and uses the team room."

export const LANES = { mba: "Second-year MBAs", ug: "Undergraduate juniors and seniors" } as const

export type Lane = { role: string; spots: string; detail: string; /** Pips drawn; omit when spots are shared. */ n?: number }

/** A role's spots, drawn as pips: navy = second-year MBA, light = undergraduate, outline = either. */
export type Seat = "mba" | "ug" | "any"

/**
 * mba and ug are omitted for a track with no roles or spots of its own (Bring your own internship).
 * team is who sits on it, drawn as avatars on the track page the way /clients draws a team
 * (TeamVisual, 2026-12-18; it replaced the "MBA or undergrad, works at, Your employer" chip).
 * teamRoom is the track's minimum in the team room (the application's teamRoomMinimum).
 */
export const TRACKS: { slug: LaneSlug; name: string; load: string; blurb: string; team: { label: string; seats: TeamSeat[] }; teamRoom: string; mba?: Lane; ug?: Lane }[] = [
  {
    slug: "client-work",
    name: "6 credits: client work",
    load: "6 credits · 20 hours a week",
    blurb: "Faculty place you on a Foundry consulting team or in a Foundry Internship with a client.",
    team: {
      label: "On a consulting team: a faculty advisor, one MBA and one undergraduate.",
      seats: [
        { kind: "fac", label: "Faculty advisor" },
        { kind: "mba", label: "MBA" },
        { kind: "ug", label: "Undergraduate" },
      ],
    },
    teamRoom: "at least 6 hours a week; excused if you are placed in person at a client",
    mba: { role: "Senior Product Manager", spots: "12 spots in all", detail: "Build and consult on the client\u2019s work, and apprentice undergraduates." },
    ug: { role: "Product Manager or Forward Deployed Engineer", spots: "12 spots in all", detail: "Build and consult on the client\u2019s work." },
  },
  {
    slug: "products",
    name: "Foundry Product",
    load: "3 credits · 10 hours a week",
    blurb: "A team of three building one of the Foundry's own products.",
    team: {
      label: "Foundry team: a faculty advisor and a team of three MBAs or undergraduates.",
      seats: [
        { kind: "fac", label: "Faculty advisor" },
        { kind: "any", label: "MBA or undergraduate" },
        { kind: "more", label: "One or more" },
      ],
    },
    teamRoom: "at least 3 hours a week",
    mba: { role: "Senior Product Manager", spots: "3 spots", n: 3, detail: "Lead a team of three." },
    ug: { role: "Product Manager", spots: "6 spots", n: 6, detail: "Build the product with your team." },
  },
  {
    slug: "ventures",
    name: "Your company",
    load: "3 credits · 10 hours a week",
    blurb: "Work on a company you are already building. The Foundry takes no ownership in it.",
    team: {
      label: "One or more founders, with a faculty advisor.",
      seats: [
        { kind: "any", label: "Founder" },
        { kind: "more", label: "One or more" },
        { kind: "fac", label: "Faculty advisor" },
      ],
    },
    teamRoom: "at least 3 hours a week",
    mba: { role: "MBA Founder", spots: "5 spots shared", detail: "Already building a company of your own." },
    ug: { role: "Undergraduate Founder", spots: "5 spots shared", detail: "Already building a company of your own." },
  },
  {
    slug: "bring-your-own",
    name: "Bring your own internship",
    load: "3 credits · 10 hours a week",
    blurb: "Credit for an internship you already have.",
    team: {
      label: "One MBA or undergraduate, with their supervisor and a faculty advisor.",
      seats: [{ kind: "any", label: "MBA or undergraduate" }],
    },
    teamRoom: "at least 3 hours a week; excused if your internship is in person",
  },
  {
    slug: "partner-internship",
    name: "Partner internship",
    load: "3 credits · 10 hours a week",
    blurb: "An internship with a Foundry partner company that chooses to hire you. Usually unpaid.",
    team: {
      label: "One or more student interns at the company.",
      seats: [
        { kind: "any", label: "Student intern" },
        { kind: "more", label: "One or more" },
      ],
    },
    teamRoom: "at least 3 hours a week; excused if you are placed in person",
  },
]

/**
 * The team room (/students#team-room, 2026-12-18, from the approved mockup students-team-room).
 * The minimums are the application's (Strategy repo, src/lib/practice/team-room.ts teamRoomMinimum
 * and application.ts teamRoomNeed): change them there first, then here. The open hours and rooms
 * are the Winter 2027 reservation. The constitution's Team room section has the rules.
 */
export const TEAM_ROOM = {
  id: "team-room",
  eyebrow: "Every option",
  heading: "The team room",
  lead:
    "Foundry students on every option spend time together in the team room. Time together in person " +
    "speeds up the work and makes it better.",
  minimums: [
    { k: "6 credits", v: "At least 6 hours a week", strong: true },
    { k: "3 credits", v: "At least 3 hours a week", strong: true },
    { k: "Interns working in person", v: "Excused, on either option", strong: true },
    { k: "Everyone", v: "Choose your hours in the application. You can change them later.", strong: false },
  ],
  points: [
    {
      title: "Every option works here.",
      body: "Students on 6 credits and on 3 credits share one room, with the Strategy Leadership Lab.",
    },
    {
      title: "Sit as a team.",
      body: "Each team takes a table, puts the week's plan on a whiteboard and starts with a five-minute check-in.",
    },
    {
      title: "Ask the room.",
      body: "Stuck for more than 15 minutes? Ask someone at another table. Answering questions is part of being in the room.",
    },
    {
      title: "Faculty drop in.",
      body: "Scott Murff, Scott Toborg and Craig Clawson, and visiting mentors from the advisory board.",
    },
  ],
  link: { label: "How the team room works", href: "https://byu-strategy.github.io/ai-foundry/students/00-constitution.html#team-room" },
  room: "RB 227",
  roomDetail:
    "Richards Building, next to the Tanner Building. Team tables, whiteboards, a projector and snacks. " +
    "Overflow rooms RB 202, 204 and 206 for calls.",
  hoursLabel: "Open hours, Winter 2027",
  hours: [
    { days: "Monday and Wednesday", times: "7:00 to 8:00 AM, 8:50 AM to 12:00 PM, and 1:20 PM to midnight" },
    { days: "Tuesday", times: "7:00 AM until class, after class until 12:00 PM, and 12:50 PM to midnight" },
    { days: "Thursday", times: "7:00 AM until class, after class until 12:00 PM, and 1:50 PM to midnight" },
    { days: "Friday", times: "7:00 AM to midnight" },
  ],
  classNote: "Class meets Tuesday and Thursday, 9:30 to 10:45 AM.",
}

/* ────────────────────────────────────────────────────────────
   Option pages: /students/client-work, /products, /ventures, /bring-your-own, /partner-internship

   One page per option, one template (src/app/students/[lane]). Facts follow the student guide and
   the application matrix (2026-12-18): change those first, then here. No wages or pay amounts on
   the site: the application states them. /students/consulting and /students/internships redirect
   to /students/client-work (next.config.ts).
   ──────────────────────────────────────────────────────────── */

export type LaneSlug = "client-work" | "products" | "ventures" | "bring-your-own" | "partner-internship"

export const LANE_SLUGS: LaneSlug[] = ["client-work", "products", "ventures", "bring-your-own", "partner-internship"]

export const laneHref = (slug: LaneSlug) => `/students/${slug}`

/** The two weekly class meetings every track shares (the application's wording). */
const CLASS_LINE = "Class on Tuesdays and Thursdays, 9:30 to 10:45 AM"

export type LanePage = {
  /** One line under the name, on the card and the page hero. */
  line: string
  /** Course numbers for Winter 2027. */
  courses: string
  /** Who the track is for. */
  who: string
  fit: string[]
  /** Longer role descriptions than the /students card carries. Omitted when the track has no roles. */
  mbaMore?: string
  ugMore?: string
  give: string[]
  get: string[]
  /** What this track's application asks for. */
  apply: string[]
}

export const LANE_PAGES: Record<LaneSlug, LanePage> = {
  "client-work": {
    line: "Client work, on a Foundry consulting team or in a Foundry Internship with a client.",
    courses: "6 credits. Graduate students: MBA 693R. Undergraduates: STRAT 490R or STRAT 477R, confirmed before registration.",
    who:
      "Second-year MBAs and undergraduate juniors and seniors who want client work. Faculty place each " +
      "student on a Foundry consulting team serving a client, or inside a client\u2019s team as an intern, " +
      "and may move students between them as client needs change. Hours and credit are the same either way.",
    fit: [
      "You have built something another person uses.",
      "You keep work moving without being chased.",
      "You can tell a client what you recommend, and why.",
    ],
    mbaMore: "Builds and consults on the client\u2019s work, and apprentices undergraduates.",
    ugMore: "Builds and consults on the client\u2019s work.",
    give: [
      "20 hours a week on client work.",
      "6 credits.",
      CLASS_LINE + ".",
      "A written update every week.",
      "A weekly check-in with your faculty advisor, and with the client\u2019s project leader when you are placed in a Foundry Internship.",
    ],
    get: [
      "Pay: paid as a BYU student employee for your 20 hours a week.",
      "A Claude Team plan seat, paid for by the Foundry.",
      "Mentorship from Foundry faculty, and from the client\u2019s project leader when you are placed in a Foundry Internship.",
      "Consulting and product building experience on client work.",
      "A letter grade, based on what you ship and on faculty, client and peer feedback.",
      "AI Foundry gear.",
    ],
    apply: [
      "Profiles: GitHub, LinkedIn and resume",
      "Career goals and a short introduction video",
      "The take-home build case and the entrance exam, unless faculty already know your work",
      "One reference",
    ],
  },
  products: {
    line: "Build one of the Foundry's own products on a team of three.",
    courses: "One section: STRAT 490R-005 for undergraduates, MBA 693R-023 for MBAs.",
    who:
      "Second-year MBAs and undergraduate juniors and seniors who want to build with AI while their " +
      "semester is full with courses, a job or recruiting. Each product has a team of three: a " +
      "Senior Product Manager and two Product Managers. The products are ones the Foundry runs for " +
      "years: French 80/20, Smarter Sheet Music, AlbertiCAD and La Grandville. " +
      "A faculty advisor works with each team.",
    fit: [
      "You have built something another person uses.",
      "You want to build with AI alongside a full semester.",
      "You keep work moving without being chased.",
    ],
    mbaMore: "Leads the team of three: has the final say on priorities and reviews work before it ships.",
    ugMore: "Plans the work with the team, then builds, tests and releases the product.",
    give: [
      "About 10 hours a week.",
      "3 credits.",
      CLASS_LINE + ".",
      "A written update every week.",
      "A review every week with your faculty advisor: your plan, what you shipped, and a short demo.",
    ],
    get: [
      "A Claude Team plan seat, paid for by the Foundry.",
      "Mentorship from a faculty advisor.",
      "A product you helped build that other people use.",
      "A letter grade, based on what you ship and on faculty and peer feedback.",
      "AI Foundry gear.",
    ],
    apply: [
      "Profiles: GitHub, LinkedIn and resume",
      "Career goals and a short introduction video",
      "The take-home build case and the entrance exam, unless faculty already know your work",
      "One reference",
    ],
  },
  ventures: {
    line: "Work on a company you are already building.",
    courses: "STRAT 477R (graduate students: MBA 693R).",
    who:
      "Second-year MBAs and undergraduate juniors and seniors who are already building a company, " +
      "with a product or customers to show. Founders work alongside each other with a faculty " +
      "advisor, and the Foundry opens its network and advisory board to them. Your company " +
      "stays yours: the Foundry takes no ownership in it.",
    fit: [
      "You are already building a company, with a product or customers to show.",
      "You want a faculty advisor and other founders around you.",
      "You can commit real hours to it this semester.",
    ],
    mbaMore: "A second-year MBA already building a company of their own.",
    ugMore: "An undergraduate junior or senior already building a company of their own.",
    give: [
      "About 10 hours a week on your company.",
      "3 credits in STRAT 477R (graduate students: MBA 693R).",
      CLASS_LINE + ".",
      "A written update every week.",
      "Reviews with your faculty advisor: what you shipped and what customers told you.",
    ],
    get: [
      "Mentorship from a faculty advisor.",
      "A cohort of student founders.",
      "The Foundry's network and advisory board.",
      "A letter grade, based on what you ship and on faculty and peer feedback.",
      "AI Foundry gear.",
    ],
    apply: [
      "Profiles: GitHub, LinkedIn and resume",
      "Career goals and a short introduction video",
      "A description of your company, in place of the take-home build case",
      "The entrance exam, unless faculty already know your work",
      "One reference",
    ],
  },
  "bring-your-own": {
    line: "Credit for an internship you already have.",
    courses: "STRAT 477R.",
    who:
      "Second-year MBAs and undergraduate juniors and seniors who already have an internship they " +
      "found on their own. You earn credit for it through STRAT 477R. Your supervisor mentors you, " +
      "with a faculty advisor, and you attend class like every Foundry student.",
    fit: [
      "You already have an internship.",
      "You found it on your own.",
      "You want credit for it.",
    ],
    give: [
      "10 hours a week at your internship.",
      "3 credits in STRAT 477R.",
      CLASS_LINE + ".",
    ],
    get: [
      "Credit toward your degree for your internship.",
      "Mentorship from your supervisor, with a faculty advisor.",
      "A letter grade, based on what you ship and on faculty, employer and peer feedback.",
      "AI Foundry gear.",
    ],
    apply: [
      "A shorter application: your LinkedIn, resume and the internship\u2019s details",
      "Your supervisor confirms the internship by email",
    ],
  },
  "partner-internship": {
    line: "An internship with a Foundry partner company that chooses to hire you. Usually unpaid.",
    courses: "STRAT 477R.",
    who:
      "Second-year MBAs and undergraduate juniors and seniors who want an internship. After you apply, " +
      "you choose the partner companies you are interested in, and only those companies see your " +
      "profile. Each company makes its own hiring decision. Craig Clawson leads partner internships.",
    fit: [
      "You want product or startup experience inside a company.",
      "You are ready to interview with partner companies.",
      "You can commit 10 hours a week.",
    ],
    give: [
      "10 hours a week for credit. Some companies would like 20; any hours beyond 10 are your choice.",
      "3 credits in STRAT 477R.",
      CLASS_LINE + ".",
      "A written update every week.",
      "A check-in with your company mentor every week.",
    ],
    get: [
      "Pay: most partner internships are unpaid; a few pay. Each listing shows its pay.",
      "Mentorship from the company\u2019s project leader, with a faculty advisor.",
      "Credit toward your degree for real work.",
      "A letter grade, based on what you ship and on faculty, company and peer feedback.",
      "AI Foundry gear.",
    ],
    apply: [
      "Profiles: GitHub, LinkedIn and resume",
      "Your relevant coursework",
      "Career goals, and a short introduction video (optional; partner companies watch it)",
      "The take-home build case and the entrance exam, unless faculty already know your work",
      "One reference",
    ],
  },
}

export const APPLY_CLOSES = "Applications close December 31."

/**
 * How matching with a partner company works (Strategy repo, docs/INTERN-MATCHING.md, 2026-12-11).
 * Students choose first; a company sees only the students interested in it.
 */
export const MATCH_STEPS_STUDENT: { title: string; body: string }[] = [
  { title: "Apply", body: "Fill in the online application." },
  { title: "Choose companies", body: "Choose the partner companies you are interested in. Only these companies see your profile." },
  { title: "Introduction", body: "When a company says “I’d like to interview,” we email you and the company an introduction." },
  { title: "Interview", body: "Reply within 24 hours with times. The mentor sends the invite for a 30-minute call." },
  { title: "Offer", body: "The company makes the offer to you directly and records it in the app." },
  { title: "Accept", body: "You accept in the app, and your other interviews close." },
]

export const MATCH_NOTE = "Each company makes its own hiring decisions. Applying does not guarantee an internship."

export const STANDING_EYEBROW = "Where you stand"

export const STANDING_LEAD =
  "Two profiles track your growth. The self-assessment rates you 1 to 5 on each Builder " +
  "skill, takes about seven minutes, does not affect your grade, and helps us staff teams " +
  "so every team covers every skill. An honest 2 is more useful to us than an inflated 4."

export const HANDBOOK_EYEBROW = "The handbook"

export const HANDBOOK_LEAD =
  "Everything a Foundry student needs to know is in the course book."

/** Only chapters that are published; each path was checked live 2026-12-09 (How teams are staffed was removed from the book). */
export const HANDBOOK_LINKS: NavLink[] = [
  { label: "The Constitution", href: HANDBOOK_URL + "students/00-constitution.html" },
  { label: "Syllabus", href: HANDBOOK_URL + "students/01-syllabus.html" },
  { label: "Getting started", href: HANDBOOK_URL + "students/02-getting-started.html" },
  { label: "Weekly updates", href: HANDBOOK_URL + "students/03-weekly-updates.html" },
  { label: "Build standards", href: HANDBOOK_URL + "students/04-build-standards.html" },
  { label: "The Builder and the Consultant", href: HANDBOOK_URL + "students/06-builder-and-consultant.html" },
  { label: "Resources by skill", href: HANDBOOK_URL + "students/07-resources.html" },
  { label: "Sprints", href: HANDBOOK_URL + "students/11-sprints.html" },
  { label: "Engagement Success Guide", href: HANDBOOK_URL + "students/13-engagement-success-guide.html" },
  { label: "Leadership roles", href: HANDBOOK_URL + "students/15-leadership-roles.html" },
]

export const ALUMNI_LINE = "Graduated, or mentoring builders?"

/* ────────────────────────────────────────────────────────────
   /students option cards (2026-12-18, the student guide)

   Two groups: 6 credits (one card) and 3 credits (four cards). No wages or pay amounts on the
   site; the application states them.
   ──────────────────────────────────────────────────────────── */

export type StudentTrack = {
  name: string
  icon: string
  load: string
  line: string
  rows: { k: string; v: string }[]
  more: string
  href: string
}

export const STUDENT_OPTIONS: { heading: string; lead: string; tracks: StudentTrack[] }[] = [
  {
    heading: "6 credits · 20 hours a week",
    lead: "Client work, paid as a BYU student employee. Faculty place you on a consulting team or in a Foundry Internship with a client, and may move you between them as client needs change. 12 spots for Winter 2027.",
    tracks: [
      {
        name: "Client work",
        icon: "group",
        load: "6 credits · 20 hours a week",
        line: "On a Foundry consulting team or in a Foundry Internship with a client.",
        rows: [
          { k: "Second-year MBA", v: "Senior Product Manager" },
          { k: "Undergraduate", v: "Product Manager or Forward Deployed Engineer" },
          { k: "Mentorship", v: "Foundry faculty, and the client\u2019s project leader for interns" },
          { k: "Pay", v: "Paid as a BYU student employee" },
          { k: "Spots", v: "12 for Winter 2027" },
        ],
        more: "About client work",
        href: "/students/client-work",
      },
    ],
  },
  {
    heading: "3 credits · 10 hours a week",
    lead: "Choose what you will work on.",
    tracks: [
      {
        name: "Foundry Product",
        icon: "cube",
        load: "3 credits · 10 hours a week",
        line: "Build one of the Foundry\u2019s own products on a team of three.",
        rows: [{ k: "Mentorship", v: "A faculty advisor" }],
        more: "About Foundry Products",
        href: "/students/products",
      },
      {
        name: "Your company",
        icon: "rocket",
        load: "3 credits · 10 hours a week",
        line: "Work on a company you are already building.",
        rows: [{ k: "Mentorship", v: "A faculty advisor" }],
        more: "About your company",
        href: "/students/ventures",
      },
      {
        name: "Bring your own internship",
        icon: "portfolio",
        load: "3 credits · 10 hours a week",
        line: "Credit for an internship you already have.",
        rows: [{ k: "Mentorship", v: "Your supervisor, with a faculty advisor" }],
        more: "About bringing your own",
        href: "/students/bring-your-own",
      },
      {
        name: "Partner internship",
        icon: "enterprise",
        load: "3 credits · 10 hours a week",
        line: "Depends on a partner company choosing to hire you.",
        rows: [{ k: "Mentorship", v: "The company\u2019s project leader, with a faculty advisor" }],
        more: "About partner internships",
        href: "/students/partner-internship",
      },
    ],
  },
]

export const APPLY_BLOCK = {
  line: "Every student fills out one application and chooses an option.",
  caption: "Every option earns a letter grade, based on what you ship and on faculty, peer and client or employer feedback.",
}

/* ────────────────────────────────────────────────────────────
   Foundry Leadership: the faculty (redesign 2026-12-17, BUILD-NOTES §4)

   The single source for the three faculty everywhere they appear: the slim list (home band,
   /clients hero) and the full cards (/clients/consulting, /about#team). Faculty are
   interchangeable: no copy assigns one of them to one track. Murff's degree is BA, Economics,
   BYU (Scott, 2026-12-17).
   ──────────────────────────────────────────────────────────── */

export type FacultyLine = { org: string; title: string }

export type FacultyMember = {
  name: string
  /** The line under the name. */
  title: string
  photo: string
  /** Slim list: the employer line, then the education line. */
  employer: string
  education: string
  /** Full card blocks. */
  current?: string[]
  experience: FacultyLine[]
  degrees: FacultyLine[]
  links?: NavLink[]
}

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    name: "Scott Murff",
    title: "Faculty Director, AI Foundry",
    photo: "/team/scott-murff.jpg",
    employer: "McKinsey & Company",
    education: "MS, Management Science and Engineering, Stanford · BA, Economics, BYU",
    current: [
      "Associate Teaching Professor of Strategy, BYU Marriott School of Business",
      "Director, Strategic Management Program",
    ],
    experience: [
      { org: "McKinsey & Company", title: "Principal Product Manager and Engagement Manager" },
      { org: "Zions Bancorporation", title: "Led quantitative forecasting of balance sheets and income statements" },
      { org: "Office of the Comptroller of the Currency", title: "Research Analyst" },
    ],
    degrees: [
      { org: "Stanford University", title: "MS, Management Science and Engineering" },
      { org: "Brigham Young University", title: "BA, Economics" },
    ],
    links: [
      { href: "https://marriott.byu.edu/directory/details?id=14373", label: "BYU Marriott directory" },
      { href: "https://www.linkedin.com/in/scottdmurff/", label: "LinkedIn" },
    ],
  },
  {
    name: "Scott Toborg",
    title: "Faculty Advisor, AI Foundry",
    photo: "/team/scott-toborg.jpg",
    employer: "AT&T",
    education: "PhD, Computer Engineering, USC · MS, Computer Science, BYU · BS, Applied Physics, BYU",
    current: [
      "Adjunct Professor of Computer Science and Strategy, BYU",
      "Executive Consultant, helping enterprises navigate strategy and deployment of AI to drive business value",
    ],
    experience: [
      { org: "Nu Skin", title: "Vice President, Global Data Science and Analytics" },
      { org: "Teradata", title: "Head of Data Science and Advanced Analytics Products; Principal Data Scientist" },
      { org: "AT&T", title: "Principal Data Scientist, Advanced Marketing Analytics; Senior Program Manager" },
    ],
    degrees: [
      { org: "University of Southern California", title: "PhD, Computer Engineering" },
      { org: "Brigham Young University", title: "MS, Computer Science" },
      { org: "Brigham Young University", title: "BS, Applied Physics" },
    ],
    links: [{ href: "https://www.linkedin.com/in/scottttoborgphd/", label: "LinkedIn" }],
  },
  {
    name: "Craig Clawson",
    title: "Faculty Advisor, AI Foundry",
    photo: "/team/craig-clawson.jpg",
    employer: "NVIDIA",
    education: "PhD, Business Economics, Chicago Booth · MBA, Chicago Booth · BA, Economics, University of Utah",
    current: ["Adjunct Professor of Strategy, BYU Marriott School of Business"],
    experience: [
      { org: "NVIDIA", title: "Director, Deep Learning Institute" },
      { org: "Jack Welch Management Institute", title: "Dean" },
      { org: "Duke Corporate Education", title: "Managing Director" },
    ],
    degrees: [
      { org: "University of Chicago Booth School of Business", title: "PhD, Business Economics" },
      { org: "University of Chicago Booth School of Business", title: "MBA" },
      { org: "University of Utah", title: "BA, Economics" },
    ],
    links: [{ href: "https://www.linkedin.com/in/cclawson/", label: "LinkedIn" }],
  },
]

export const LEADERSHIP_LABEL = "Foundry Leadership"

export const LEADERSHIP_LINE = "Every engagement team includes Scott Murff, Scott Toborg or Craig Clawson."

/* ────────────────────────────────────────────────────────────
   For clients: /clients, /clients/consulting, /clients/internships, /data
   (redesign 2026-12-17, BUILD-NOTES §5). Copy is verbatim from the approved mockups.

   Public client pages carry no fees, billing, employer, agreement, quote, signing, deletion
   timing, student pay or grade wording, and nothing about regulated data: those live in the
   offline client guide sent after a first call. Term wording everywhere: 13 weeks, one semester.
   ──────────────────────────────────────────────────────────── */

export const TERM = "13 weeks, one semester"

/** Who is on a Foundry team, drawn as avatars: royal = faculty, navy = MBA, light = undergraduate or any student. */
export type TeamSeat = { kind: "fac" | "mba" | "ug" | "any" | "more"; label: string }

export const CONSULTING_TEAM: { label: string; seats: TeamSeat[] } = {
  label: "Foundry team: a faculty advisor, one MBA and one undergraduate.",
  seats: [
    { kind: "fac", label: "Faculty advisor" },
    { kind: "mba", label: "MBA" },
    { kind: "ug", label: "Undergraduate" },
  ],
}

export const INTERNSHIP_TEAM: { label: string; seats: TeamSeat[] } = {
  label: "Foundry team: one or more student interns.",
  seats: [
    { kind: "any", label: "Student intern" },
    { kind: "more", label: "One or more" },
  ],
}

export type ClientOffer = {
  name: string
  line: string
  href: string
  team: typeof CONSULTING_TEAM
  rows: { k: string; v: string }[]
}

export const CLIENT_OFFERS: ClientOffer[] = [
  {
    name: "Foundry Consulting",
    line: "A faculty-led team scopes and delivers a defined outcome.",
    href: "/clients/consulting",
    team: CONSULTING_TEAM,
    rows: [
      { k: "Team", v: "Typically one MBA and one undergraduate, with a faculty advisor" },
      { k: "Deliverables", v: "A defined outcome, scoped with you" },
      { k: "Mentorship", v: "Foundry faculty" },
      { k: "Hours", v: "20 a week per student" },
      { k: "Term", v: TERM },
    ],
  },
  {
    name: "Foundry Internships",
    line: "One or more students work on your priorities.",
    href: "/clients/internships",
    team: INTERNSHIP_TEAM,
    rows: [
      { k: "Team", v: "One or more students" },
      { k: "Deliverables", v: "Set by you as the work comes" },
      { k: "Mentorship", v: "Your project leader, with Foundry faculty" },
      { k: "Hours", v: "20 a week per student" },
      { k: "Term", v: TERM },
    ],
  },
]

/** AI enablement as a third way to work, shown on the home page only (Scott Murff, 2026-12-18:
 *  not a primary focus, but the Foundry still runs it for clients who ask). No page of its own yet,
 *  so the card goes to the contact form. */
export const ENABLEMENT_TEAM: { label: string; seats: TeamSeat[] } = {
  label: "Taught by Foundry faculty with MBA and undergraduate builders.",
  seats: [
    { kind: "fac", label: "Foundry faculty" },
    { kind: "mba", label: "MBA" },
    { kind: "ug", label: "Undergraduate" },
  ],
}

export const ENABLEMENT_OFFER: ClientOffer = {
  name: "AI enablement",
  line: "Boot camps and workshops that train your team to build with AI.",
  href: "/contact",
  team: ENABLEMENT_TEAM,
  rows: [
    { k: "Who attends", v: "Your team" },
    { k: "Format", v: "Boot camps and workshops" },
    { k: "Tools", v: "Claude Code, Codex, and frontier agent tooling" },
    { k: "Length", v: "Set with you" },
  ],
}

/** The home page's ways-to-work band: the two offers plus AI enablement, then the engagement timeline. */
export const HOME_WAYS_HEADING = "Ways to work with us"

export const HOME_WAYS_LEAD = "How to engage a Foundry team."

/**
 * The engagement timeline (Timeline component). Columns: 1 is the pre-term column, 2 to 14 are
 * weeks 1 to 13, 15 is the after-term fork. `row` puts the label above (1) or below (3) the bar;
 * `end` right-aligns it. `ticks` splits a bar into segments with a mark at each end: 11 weekly
 * check-ins. No sprint length is stated (Scott, 2026-12-18).
 */
export type TimelinePhase = {
  name: string
  when: string
  desc: string
  from: number
  to: number
  row: 1 | 3
  kind?: "pre" | "main"
  end?: boolean
  ticks?: number
  weekly?: boolean
}

export type TimelineSpec = { label: string; phases: TimelinePhase[]; after: string[] }

export const CONSULTING_TIMELINE: TimelineSpec = {
  label:
    "Timeline: scoping before the term, onboarding in week 1, delivery in weeks 2 to 11, ramp down in week 12, " +
    "handoff in week 13, then a maintenance agreement or an extension.",
  phases: [
    { name: "Scoping", when: "Before the term, 1 to 2 weeks", desc: "The outcome, the team and the devices and AI setup.", from: 1, to: 2, row: 1, kind: "pre" },
    { name: "Onboarding", when: "Week 1", desc: "Access, devices and AI setup. The team meets you.", from: 2, to: 3, row: 3 },
    { name: "Delivery", when: "Weeks 2 to 11", desc: "Sprints, each ending with a demo and your feedback.", from: 3, to: 13, row: 1, kind: "main" },
    { name: "Ramp down", when: "Week 12", desc: "Finish, document, test.", from: 13, to: 14, row: 3, end: true },
    { name: "Handoff", when: "Week 13", desc: "Work and access handed over.", from: 14, to: 15, row: 1, end: true },
  ],
  after: ["Maintenance agreement", "Extension"],
}

export const INTERNSHIP_TIMELINE: TimelineSpec = {
  label:
    "Timeline: matching before the term, onboarding in week 1, work on your priorities in weeks 2 to 12, " +
    "wrap-up in week 13, then an extension or hiring your intern.",
  phases: [
    { name: "Matching", when: "Before the term, 1 to 2 weeks", desc: "The work, your project leader, devices and AI setup. The Foundry selects the students.", from: 1, to: 2, row: 1, kind: "pre" },
    { name: "Onboarding", when: "Week 1", desc: "Access and setup. The intern meets your team.", from: 2, to: 3, row: 3 },
    { name: "Work on your priorities", when: "Weeks 2 to 12", desc: "Directed by your project leader, with weekly check-ins.", from: 3, to: 14, row: 1, kind: "main", ticks: 11, weekly: true },
    { name: "Wrap-up", when: "Week 13", desc: "Work and access handed over.", from: 14, to: 15, row: 3, end: true },
  ],
  after: ["Extension", "Hire your intern"],
}

export const CLIENTS_PAGE = {
  eyebrow: "For clients",
  heading: "Ways to work with us",
  optionsHeading: "Options",
  howHeading: "How an engagement works",
  howCaption:
    "13 weeks, one semester. Internships follow the same weeks, with weekly check-ins with your project leader.",
  dataLine: "How client data and AI accounts are handled:",
  dataLink: { label: "Data and AI", href: "/data" },
  startHeading: "Get started",
  startLead: "Engagements start in January (Winter) or September (Fall).",
  steps: [
    { title: "Talk", body: "A conversation with a Foundry faculty member about the work." },
    { title: "Scope", body: "Consulting or internships, the work, and a devices and AI setup." },
    { title: "Start", body: "Your team starts in the first week of the semester." },
  ],
}

export const CONSULTING_PAGE = {
  back: { label: "Ways to work with us", href: "/clients" },
  heading: "Foundry Consulting",
  lead: "A faculty-led team scopes and delivers a defined outcome.",
  facts: [
    { k: "Team", v: "Faculty advisor, one MBA, one undergraduate" },
    { k: "Hours", v: "20 a week per student" },
    { k: "Term", v: TERM },
  ],
  getHeading: "What you get",
  get: [
    "A defined outcome, scoped with you.",
    "A demo and your feedback at the end of each sprint.",
    "The work and access, handed over at the end.",
    "Ownership of the work.",
    "A faculty advisor for escalations.",
  ],
  teamHeading: "Your team",
  teamLead: "The Foundry selects the students.",
  roles: [
    {
      who: "BYU faculty",
      title: "Faculty advisor",
      body: "Owns the client relationship, the scope and the result. Reviews deliverables and joins client calls.",
    },
    {
      who: "Second-year MBA",
      title: "Senior Product Manager (External)",
      body: "Your main day-to-day contact. Sets priorities and reviews work before you see it.",
    },
    {
      who: "Undergraduate junior or senior",
      title: "Forward Deployed Engineer",
      body: "Builds the work, talks with you and presents their own work.",
    },
  ],
  howHeading: "How a project works",
  otherLabel: "Other option",
  other: { label: "Foundry Internships", href: "/clients/internships" },
}

export const INTERNSHIPS_PAGE = {
  heading: "Foundry Internships",
  lead: "One or more students work on your priorities.",
  internHeading: "The intern",
  intern: [
    { k: "Hours", v: "20 a week" },
    { k: "Term", v: TERM },
    { k: "Class", v: "Tuesdays and Thursdays, 9:30 to 10:45 AM" },
    { k: "Mentorship", v: "Your project leader, with Foundry faculty" },
    { k: "Faculty lead", v: "Scott Murff leads Foundry Internship placements" },
  ],
  respHeading: "Responsibilities",
  youProvide: [
    "A project leader who meets the intern every week",
    "Tool access and a work plan in the first week",
    "The work, set as it comes",
    "Feedback at each sprint demo",
    "A devices and AI setup",
  ],
  foundryProvides: [
    "Student selection",
    "A faculty advisor for every intern",
    "Class and sprint reviews for every intern",
  ],
  howHeading: "How an internship works",
  startHeading: "Get started",
  startLead: "Internships start in January (Winter) or September (Fall).",
}

export const DATA_PAGE = {
  heading: "Data and AI",
  lead: "How Foundry teams handle your data and which AI accounts they use.",
  everyHeading: "In every setup",
  setupsHeading: "Three setups",
  setupsLead: "Foundry teams work within your IT setup, in one of three ways.",
  setups: ["Foundry AI accounts", "Your AI accounts", "Your devices and AI accounts"],
  rows: [
    { k: "Device", v: ["Student\u2019s own laptop", "Student\u2019s own laptop", "Client-issued laptop"] },
    { k: "AI accounts", v: ["Foundry Claude Team plan and CES GPT", "Your AI subscription", "Your AI subscription"] },
    { k: "Who administers the AI accounts", v: ["The Foundry", "You", "You"] },
    { k: "Model training", v: ["None on the Foundry\u2019s Claude Team plan", "Your account settings", "Your account settings"] },
    { k: "Who controls access to AI accounts", v: ["The Foundry", "You", "You"] },
    { k: "Your data on students\u2019 own devices", v: ["Yes", "Yes", "No"] },
  ],
  closing: "Engagement-specific terms are in the client guide we send after a first conversation.",
  commercialTerms: "https://www.anthropic.com/legal/commercial-terms",
}

/* ────────────────────────────────────────────────────────────
   /products: the products the Foundry builds and runs itself (2026-12-31).
   /work is evidence for clients and keeps client and builder products; this page is for the
   people who would use a Foundry Product. Every fact restates the product's own live site.
   Smarter Sheet Music copy never says "AI".
   ──────────────────────────────────────────────────────────── */

export type FoundryProduct = {
  id: string
  name: string
  /** The product's own app icon, in public/products/. */
  logo: string
  /** What the product is for, in the hero list. An aim, never a claim about results. */
  mission: string
  line: string
  audience: string
  points: string[]
  runsOn: string
  today: string
  site: NavLink
  image: string
  imageAlt: string
}

export const PRODUCTS_PAGE = {
  heading: "Foundry Products",
  /** The Foundry's purpose, then how this lane serves it. Names no product, so it holds as the
   *  portfolio grows (Scott, 2026-12-31). */
  lead: PURPOSE.replace(/\.$/, ""),
  why: "We are building a portfolio of products that we hope will do that.",
  portfolio: "Our initial portfolio includes",
  students: {
    title: "Build a Foundry Product",
    body: "In Winter 2027, student teams take on these products for 3 credits. A faculty advisor works with each team.",
    cta: { label: "The Foundry Product option", href: "/students/products" },
  },
  clients: {
    title: "Build one with us",
    body: "Foundry teams also build products for organizations. Each team is led by BYU faculty.",
    cta: { label: "Ways to work with us", href: "/clients" },
  },
}

export const FOUNDRY_PRODUCTS: FoundryProduct[] = [
  {
    id: "french-80-20",
    name: "French 80/20",
    logo: "/products/french-80-20.png",
    mission: "Connect people across cultures through language",
    line: "A French course that starts with the words people use most",
    audience: "People learning French",
    points: [
      "Words ranked by how often they appear in 65 million words of French films and novels",
      "Dialogues on topics you pick, and classic French novels",
      "Speech recognition that scores every attempt",
    ],
    runsOn: "Web and iPhone",
    today: "Free to start",
    site: { label: "Visit french8020.com", href: "https://french8020.com" },
    image: "/showcase/product-french-80-20.jpg",
    imageAlt: "The French 80/20 home page",
  },
  {
    id: "smarter-sheet-music",
    name: "Smarter Sheet Music",
    logo: "/products/smarter-sheet-music.png",
    mission: "Help more people experience the joy of playing music",
    line: "Piano arrangements with everything a new reader needs printed on the page",
    audience: "Beginner and intermediate pianists",
    points: [
      "Every song in two levels, beginner and intermediate",
      "Finger numbers, note names and pedal marked",
      "Officially licensed, through Sheet Music Direct",
    ],
    runsOn: "Web",
    today: "First two songs coming soon to Sheet Music Direct",
    site: { label: "Visit smartersheetmusic.com", href: "https://smartersheetmusic.com" },
    image: "/showcase/product-smarter-sheet-music.jpg",
    imageAlt: "The Smarter Sheet Music home page, with a marked-up line of Silent Night",
  },
  {
    id: "alberticad",
    name: "AlbertiCAD",
    logo: "/products/alberticad.png",
    mission: "Make good homes faster to build, less expensive and available to more people",
    line: "House design on real ground, through drawings, cost, permit and construction",
    audience: "Home buyers, designers, engineers and builders",
    points: [
      "Loads the ground, sun and public records for the spot you choose",
      "Design by hand in 2D and 3D, or ask for a change in words",
      "Works out structure, drawing sheets and cost from the same house",
    ],
    runsOn: "Web",
    today: "For early decisions. Plans are conceptual, not a permit set",
    site: { label: "Visit alberticad.com", href: "https://alberticad.com" },
    image: "/showcase/product-alberticad-three-gable.jpg",
    imageAlt: "AlbertiCAD showing a three-gable house in 3D on a hillside",
  },
  {
    id: "la-grandville",
    name: "La Grandville",
    logo: "/products/la-grandville.png",
    mission: "Help people understand the economy well enough to steer it for good",
    line: "An economics textbook and a working model of an economy in one app",
    audience: "People studying economics",
    points: [
      "Every balance sheet in an economy on one screen",
      "Step through each transaction and see what it changes",
      "Build an economy from zero, starting with one person",
    ],
    runsOn: "Web, no account needed",
    today: "Introduction and first nine chapters are written",
    site: { label: "Visit lagrandville.com", href: "https://lagrandville.com" },
    image: "/showcase/product-la-grandville.jpg",
    imageAlt: "La Grandville showing who owes whom in an example economy",
  },
]
