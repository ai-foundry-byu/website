import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * POST /api/quote. Submits a quote request.
 *
 * Writes to the same Supabase project the previous site used, table
 * project_proposals (see supabase/migrations/002_project_proposals.sql and
 * 003_quote_fields.sql, which adds phone and website for this form).
 * The client is created lazily at request time so `next build` succeeds
 * on machines without the env vars.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* null when the deployment has no database configured (a preview without the env): the route then
   still validates and answers with a JSON error instead of throwing before it can reply */
function getSupabase() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_KEY
  return url && key ? createClient(url, key) : null
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const first = str(body.first_name)
    const last = str(body.last_name)
    const email = str(body.email)?.toLowerCase() ?? null
    const phone = str(body.phone)
    const company = str(body.company)
    const description = str(body.project_description)

    if (!first || !last || !email || !company || !description) {
      return NextResponse.json(
        {
          error:
            "First name, last name, email, company, and a project description are required.",
        },
        { status: 400 }
      )
    }

    if (!EMAIL.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 })
    }

    const website = str(body.website)
    if (website && (/\s/.test(website) || !website.includes("."))) {
      return NextResponse.json({ error: "Enter a valid website address." }, { status: 400 })
    }

    // The table requires a title; the form deliberately does not ask for one
    // (eight fields, see FORMS.md). Derive it from the description so the
    // admin list stays scannable.
    const project_title =
      description.length > 60 ? description.slice(0, 57).trimEnd() + "..." : description

    const row = {
      contact_name: `${first} ${last}`,
      email,
      phone,
      organization: company,
      website,
      project_title,
      project_description: description,
      desired_timeline: str(body.desired_timeline),
      status: "pending",
      source: "web",
    }

    const supabase = getSupabase()
    if (!supabase) {
      console.error("quote submission: SUPABASE_URL or SUPABASE_SERVICE_KEY is not set")
      return NextResponse.json(
        { error: "Could not submit right now. Please try again." },
        { status: 503 }
      )
    }

    const { data, error } = await supabase
      .from("project_proposals")
      .insert(row)
      .select("id")
      .single()

    if (error) {
      console.error("quote insert error:", error)
      return NextResponse.json(
        { error: "Could not submit right now. Please try again." },
        { status: 500 }
      )
    }

    // Tell Scott (Scott Murff, 2026-12-18). Best effort: the row is already saved, so a failed
    // email never fails the submission; it is logged instead.
    await notify(row).catch((err) => console.error("quote notify error:", err))

    return NextResponse.json({ success: true, id: data.id })
  } catch (err) {
    console.error("quote submission error:", err)
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
  }
}

/**
 * Emails each new Get in touch submission through Resend. Needs RESEND_API_KEY and
 * QUOTE_NOTIFY_FROM (a sender on a domain verified in Resend) in the Vercel environment;
 * QUOTE_NOTIFY_TO defaults to scott.murff@byu.edu. Without the key it does nothing.
 */
async function notify(row: Record<string, string | null>) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.QUOTE_NOTIFY_FROM
  if (!key || !from) {
    console.warn("quote notify skipped: RESEND_API_KEY or QUOTE_NOTIFY_FROM is not set")
    return
  }
  const to = process.env.QUOTE_NOTIFY_TO || "scott.murff@byu.edu"
  const esc = (s: string | null) =>
    (s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  const line = (k: string, v: string | null) =>
    v ? `<tr><td style="padding:4px 12px 4px 0;color:#4A5563;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>` : ""
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1A1A1A;line-height:1.5">
<p>New Get in touch submission on aifoundry.byu.edu.</p>
<table style="border-collapse:collapse">${line("Name", row.contact_name)}${line("Email", row.email)}${line("Phone", row.phone)}${line("Organization", row.organization)}${line("Website", row.website)}${line("Timeline", row.desired_timeline)}</table>
<p style="white-space:pre-wrap;margin-top:12px">${esc(row.project_description)}</p></div>`
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: row.email ?? undefined,
      subject: `Get in touch: ${row.organization ?? row.contact_name}`,
      html,
    }),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
}

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim() : null
}
