"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ds/Button"
import { EmptyState } from "@/components/ds/EmptyState"
import { Icon } from "@/components/ds/Icon"
import { Input } from "@/components/ds/Input"
import { Textarea } from "@/components/ds/Textarea"
import { showAlert, showConfirmation, showFirstError } from "@/lib/showConfirmation"
import { CONTACT_CONFIRM, CONTACT_REASONS, type ContactReasonKey } from "@/lib/content"
import styles from "./ContactForm.module.css"

/**
 * The Get in touch form (2026-12-18, mockup contact-merged): choose one of six reasons, then name,
 * email and organization, then what that reason asks for. Posts to the AI Foundry app's
 * /app/api/contact (same origin through the /app rewrite in next.config.ts), which saves the person
 * to the Strategy database's contacts, saves the message and emails Scott Murff; "stay" only joins
 * the mailing list. /contact?reason=<key> preselects a reason and ?from=<source> is passed along.
 * It replaced QuoteForm and the website's own /api/quote.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const KEYS = CONTACT_REASONS.map((r) => r.key)

export function ContactForm() {
  const [reason, setReason] = useState<ContactReasonKey>("work")
  const [from, setFrom] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState<ContactReasonKey | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const done = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const alert = useRef<HTMLParagraphElement>(null)
  /* counts refused sends: each one brings the first error into view, once it has rendered */
  const [refused, setRefused] = useState(0)
  const r = CONTACT_REASONS.find((x) => x.key === reason)!

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const want = q.get("reason") as ContactReasonKey | null
    if (want && KEYS.includes(want)) setReason(want)
    setFrom(q.get("from"))
  }, [])

  useEffect(() => {
    if (sent) showConfirmation(done.current)
  }, [sent])

  useEffect(() => {
    if (refused) showFirstError(form.current)
  }, [refused])

  useEffect(() => {
    if (serverError) showAlert(alert.current)
  }, [serverError])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const f = new FormData(e.currentTarget)
    const val = (k: string) => String(f.get(k) || "").trim()
    const errs: Record<string, string> = {}
    if (!val("first")) errs.first = "First name is required."
    if (!val("last")) errs.last = "Last name is required."
    if (!val("email")) errs.email = "Email is required."
    else if (!EMAIL.test(val("email"))) errs.email = "Enter a valid email address."
    if (r.message === "required" && !val("message")) errs.message = "A message is required."
    setErrors(errs)
    if (Object.keys(errs).length) {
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
          reason,
          first_name: val("first"),
          last_name: val("last"),
          email: val("email"),
          organization: val("organization"),
          message: r.message === "none" ? "" : val("message"),
          options: f.getAll("options").map(String),
          source: "contact",
          from,
          website: val("website"),
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        setServerError(body?.error ?? "Could not send that right now. Please try again.")
        return
      }
      setSent(reason)
    } catch {
      setServerError("Could not send that right now. Please try again.")
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    const c = sent === "stay" ? CONTACT_CONFIRM.stay : CONTACT_CONFIRM.message
    return (
      <div ref={done} tabIndex={-1} style={{ outline: "none" }}>
        <EmptyState eyebrow={c.eyebrow} title={c.title} detail={c.detail}>
          <div style={{ marginTop: "8px" }}>
            <Button variant="secondary" onClick={() => setSent(null)}>
              Back to the form
            </Button>
          </div>
        </EmptyState>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className={styles.form}>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          Why are you getting in touch?<span className={styles.req}> *</span>
        </legend>
        <div className={styles.reasons}>
          {CONTACT_REASONS.map((x) => (
            <label key={x.key} className={styles.reason}>
              <input
                type="radio"
                name="reason"
                value={x.key}
                className={styles.radio}
                checked={reason === x.key}
                onChange={() => {
                  setReason(x.key)
                  setErrors(({ message: _drop, ...rest }) => rest) // eslint-disable-line @typescript-eslint/no-unused-vars
                }}
              />
              <span className={styles.icon} aria-hidden="true">
                <Icon name={x.icon} size={20} />
              </span>
              <span className={styles.title}>{x.label}</span>
              <span className={styles.sub}>{x.sub}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.grid}>
        <Input label="First name" name="first" required autoComplete="given-name" error={errors.first} />
        <Input label="Last name" name="last" required autoComplete="family-name" error={errors.last} />
        <Input label="Email" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Input label="Organization" name="organization" autoComplete="organization" />
      </div>
      {/* Honeypot: hidden from people and screen readers; a bot fills it. */}
      <div aria-hidden="true" className={styles.honeypot}>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* key: a new reason starts with empty reason-specific fields */}
      <div key={reason} className={styles.group}>
        {r.options ? (
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend} style={{ marginBottom: "8px" }}>
              {r.options.label}
              <span className={styles.opt}> (optional)</span>
            </legend>
            <div className={styles.chips}>
              {r.options.items.map((o) => (
                <label key={o.key} className={styles.chip}>
                  <input type="checkbox" name="options" value={o.key} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        {r.message !== "none" ? (
          <Textarea
            label="Message"
            name="message"
            required={r.message === "required"}
            rows={5}
            hint={r.hint}
            error={errors.message}
          />
        ) : null}
        {r.note ? (
          <p className={`caption ${styles.note}`}>
            {r.note.text}
            {r.note.link ? (
              <>
                {" "}
                <Link href={r.note.link.href} className="link-draw">
                  {r.note.link.label} →
                </Link>
              </>
            ) : null}
          </p>
        ) : null}
      </div>

      <div className={styles.actions}>
        <Button variant="primary" size="lg" type="submit" loading={sending}>
          {sending ? "Sending" : "Send"}
        </Button>
        {serverError ? (
          <p ref={alert} role="alert" className={styles.alert}>
            Error: {serverError}
          </p>
        ) : null}
      </div>
    </form>
  )
}
