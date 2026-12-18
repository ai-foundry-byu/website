"use client"

import { useEffect, useId, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { CurtainNavLink } from "@/components/CurtainRoute"
import { Icon } from "@/components/ds/Icon"
import type { NavGroup, NavItem } from "@/lib/content"

const LABEL: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontWeight: 500,
  fontSize: "var(--size-ui)",
  color: "var(--navy)",
}

/** Hover-out grace, so a pointer crossing the gap to the panel does not close it. */
const CLOSE_DELAY = 160
/** A click this soon after a hover-open is the same gesture, not a request to close. */
const HOVER_GRACE = 600

/**
 * A top-bar menu (For clients, For students, About; redesign 2026-12-17). The label is a
 * <button>: Tab reaches it, Enter or Space opens it, and the panel's links follow it in the tab
 * order. The panel opens on click and on hover, and closes on Escape (focus returns to the
 * button), a click outside, focus leaving the menu, choosing a page, and a route change. Same
 * panel as AccountMenu: white, hairline border, system radius, no shadow. Each panel starts with
 * an Overview item (the group's name as a small label above it, a hairline below), then the
 * children, each with a one-line subline; student tracks carry a 20px Carbon icon.
 */
export function NavMenu({ group }: { group: NavGroup }) {
  const pathname = usePathname()
  // Open is remembered against the page it was opened on, so a route change closes the menu
  // without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null)
  const ref = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpenOn(null)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      // focus returns to the label only when it was inside this menu (a hover-opened
      // menu does not pull focus from wherever the keyboard user is)
      if (ref.current?.contains(document.activeElement)) btn.current?.focus()
      setOpenOn(null)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", esc)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", esc)
    }
  }, [open])

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  // When the pointer arrives, hover opens the menu, and the click that usually follows must not
  // close it again: a click within HOVER_GRACE ms of a hover-open keeps it open.
  const hoverAt = useRef(0)
  const enter = () => {
    if (timer.current) clearTimeout(timer.current)
    if (!open) hoverAt.current = Date.now()
    setOpen(true)
  }
  const leave = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY)
  }

  const item = (link: NavItem, overview = false) => (
    <CurtainNavLink
      href={link.href}
      onClick={() => setOpen(false)}
      className={`af-menu__a${link.icon ? " af-menu__a--ic" : ""}`}
    >
      {link.icon ? (
        <span className="af-menu__ic" aria-hidden="true">
          <Icon name={link.icon} size={20} />
        </span>
      ) : null}
      {overview ? <span className="af-menu__grp">{group.label}</span> : null}
      <span style={overview ? { fontWeight: 600 } : undefined}>{link.label}</span>
      <span className="af-menu__sub">{link.sub}</span>
    </CurtainNavLink>
  )

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onBlur={(e) => {
        if (ref.current && !ref.current.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open || Date.now() - hoverAt.current < HOVER_GRACE)}
        className="link-draw inline-flex items-center gap-1 whitespace-nowrap"
        style={{ ...LABEL, background: "transparent", border: 0, padding: 0, cursor: "pointer" }}
      >
        {group.label}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform var(--dur-fast) var(--ease-stamp)" }}>
          <path d="M3 4.5 6 7.5 9 4.5" />
        </svg>
      </button>
      <ul id={id} className="af-menu" hidden={!open} aria-label={group.label}>
        <li className="af-menu__ov">{item(group.overview, true)}</li>
        {group.items.map((link) => (
          <li key={link.href}>{item(link)}</li>
        ))}
      </ul>
    </div>
  )
}
