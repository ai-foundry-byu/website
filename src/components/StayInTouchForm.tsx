"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ds/Button"
import { EmptyState } from "@/components/ds/EmptyState"
import { Input } from "@/components/ds/Input"
import { showAlert, showConfirmation, showFirstError } from "@/lib/showConfirmation"
import { CONTACT_CONFIRM } from "@/lib/content"
import styles from "./QuoteForm.module.css"

/**
 * "Stay in touch" on /network: the email-only way onto the AI Foundry mailing list, built for a QR
 * code on a slide. Name and email, email the only required field. Posts to the app's
 * /app/api/contact as reason "stay" (same origin through the /app rewrite), the same list Stay in
 * touch on /contact joins. ?from=<source> on the page URL is passed along, so /network?from=aipm
 * marks signups from the AI PM Bootcamp. The interest checkboxes were dropped 2026-12-18: the
 * Get in touch form's reasons carry those choices now.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function StayInTouchForm() {
  const [from, setFrom] = useState<string | null>(null)
  const [error, setError] = useState<string | undefined>()
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const done = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const alert = useRef<HTMLParagraphElement>(null)
  /* counts refused sends: each one brings the first error into view, once it has rendered */
  const [refused, setRefused] = useState(0)

  useEffect(() => {
    if (sent) showConfirmation(done.current)
  }, [sent])

  useEffect(() => {
    if (refused) showFirstError(form.current)
  }, [refused])

  useEffect(() => {
    if (serverError) showAlert(alert.current)
  }, [serverError])

  useEffect(() => {
    setFrom(new URLSearchParams(window.location.search).get("from"))
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const f = new FormData(e.currentTarget)
    const email = String(f.get("email") || "").trim()
    const err = !email ? "Email is required." : !EMAIL.test(email) ? "Enter a valid email address." : undefined
    setError(err)
    if (err) {
      setRefused((n) => n + 1)
      return
    }
    setSending(true)
    setServerError(null)
    try {
      const res = await fetch("/app/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: "stay",
          email,
          first_name: f.get("first"),
          last_name: f.get("last"),
          source: "network",
          from,
          website: f.get("website"),
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        setServerError(body?.error ?? "Could not save that right now. Please try again.")
        return
      }
      setSent(true)
    } catch {
      setServerError("Could not save that right now. Please try again.")
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    const c = CONTACT_CONFIRM.stay
    return (
      <div ref={done} tabIndex={-1} style={{ outline: "none" }}>
        <EmptyState eyebrow={c.eyebrow} title={c.title} detail={c.detail} />
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className={styles.grid}>
      <Input label="First name" name="first" autoComplete="given-name" />
      <Input label="Last name" name="last" autoComplete="family-name" />
      <div style={{ gridColumn: "1 / -1" }}>
        <Input label="Email" name="email" type="email" required autoComplete="email" error={error} />
      </div>
      {/* Honeypot: hidden from people and screen readers; a bot fills it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: "14px", marginTop: "6px", flexWrap: "wrap" }}>
        <Button variant="primary" size="lg" type="submit" loading={sending}>
          {sending ? "Sending" : "Stay in touch"}
        </Button>
        <span className="caption" style={{ color: "var(--text-meta)" }}>
          Only your email is required.
        </span>
        {serverError ? (
          <p
            ref={alert}
            role="alert"
            style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-caption)", lineHeight: 1.4, color: "var(--royal)", margin: 0, flexBasis: "100%" }}
          >
            Error: {serverError}
          </p>
        ) : null}
      </div>
    </form>
  )
}
