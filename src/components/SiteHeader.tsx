import Image from "next/image"
import { CurtainNavLink } from "@/components/CurtainRoute"
import { AccountMenu } from "@/components/AccountMenu"
import { MobileMenu } from "@/components/MobileMenu"
import { NavMenu } from "@/components/NavMenu"
import { Button } from "@/components/ds/Button"
import { AFBuild } from "@/components/AFBuild"
import { NAV_CTA, NAV_GROUPS, PROGRAM, SCHOOL_FULL, SPONSORS } from "@/lib/content"

const SPONSOR = SPONSORS[0]

/**
 * Top bar: co-brand lockup left, the four menus (Clients, Products, Students, About), the door into
 * the app (AccountMenu), and the Get in touch button right (redesign 2026-12-17). Port of
 * design_handoff .../navigation/NavBar.jsx onto the repo's nav content.
 *
 * The mark is a draft lockup (Scott Murff, 2026-11-26): the official BYU Strategy
 * program logo (Marriott's file, unaltered), a hairline rule, then the AI FOUNDRY
 * wordmark drawn live (AFBuild, light). On the home page it plays its blueprint build on first
 * paint and its O hands the hexagon and diamond to the hero (HeroPair). Get in touch shows on every page,
 * the home page included (Scott Murff, 2026-12-18).
 *
 * Menus are NavMenu (click, hover, Escape, outside click). Below 1100px the phone and tablet
 * menu lists the same three groups flat, under small group labels.
 */
export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: "#fff", borderBottom: "1px solid var(--border-hairline)" }}
    >
      <div
        className="mx-auto flex items-center justify-between gap-6"
        style={{ maxWidth: "calc(var(--container) + 2 * var(--container-pad))", padding: "0 var(--container-pad)", height: "72px" }}
      >
        <CurtainNavLink href="/" className={`af-lockup no-underline${home ? " af-lockup-home" : ""}`} aria-label={`${PROGRAM}, ${SPONSOR.name}, ${SCHOOL_FULL}`}>
          <Image src={SPONSOR.logo} alt="" width={SPONSOR.width} height={SPONSOR.height} priority className="af-lockup-parent" />
          <span className="af-lockup-rule" aria-hidden="true" />
          <AFBuild theme="light" id="af-bar-wn" build={home} className="af-lockup-mark" />
        </CurtainNavLink>

        {/* desktop nav — the tabs carry the link-draw underline (motion
            plan #2) so header hover speaks the same hairline language. */}
        <nav aria-label="Main" className="hidden items-center gap-7 min-[1100px]:flex">
          {NAV_GROUPS.map((g) => (
            <NavMenu key={g.label} group={g} />
          ))}
          {/* The door into the app, set off from the site's own pages by a hairline. */}
          <span aria-hidden="true" style={{ width: 1, height: 20, background: "var(--border-hairline)", margin: "0 -6px" }} />
          <AccountMenu variant="bar" />
          <Button variant="primary" href={NAV_CTA.href}>
            {NAV_CTA.label}
          </Button>
        </nav>

        {/* mobile and tablet nav: a native disclosure that MobileMenu closes on a pick,
            an outside tap, Escape and a route change. The bar
            switches at 1100px, since a fourth menu (Products) ran into the lockup at 1024px
            (2026-12-31). It was lg, not md, before that: with About and Sign in beside
            three tabs and the button, at 768 to 900px the bar squeezed the
            lockup to 36 to 190px wide (measured 2026-10-15). */}
        <MobileMenu className="relative min-[1100px]:hidden">
          <summary
            className="cursor-pointer list-none px-2 py-2 [&::-webkit-details-marker]:hidden"
            style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "var(--size-ui)", color: "var(--navy)" }}
          >
            Menu
          </summary>
          <nav
            aria-label="Main"
            className="absolute right-0 top-full z-50 mt-2 w-64 py-2"
            style={{ background: "#fff", border: "1px solid var(--border-hairline)", borderRadius: "var(--radius)", maxHeight: "calc(100dvh - 88px)", overflowY: "auto" }}
          >
            <ul>
              {/* The three menus, each under a small label, since the phone menu is already a list
                  and needs no second disclosure. */}
              {NAV_GROUPS.map((group, gi) => [
                <li
                  key={group.label}
                  className="px-4 pb-1 pt-3"
                  style={{
                    borderTop: gi ? "1px solid var(--border-hairline)" : undefined,
                    marginTop: gi ? 4 : 0,
                    fontFamily: "var(--font-body)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--text-meta)",
                  }}
                >
                  {group.label}
                </li>,
                ...[group.overview, ...group.items].map((link) => (
                  <li key={group.label + link.href}>
                    <CurtainNavLink
                      href={link.href}
                      className="block px-4 py-2.5 no-underline"
                      style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "var(--size-ui)", color: "var(--navy)" }}
                    >
                      {link.label}
                    </CurtainNavLink>
                  </li>
                )),
              ])}
              <li style={{ borderTop: "1px solid var(--border-hairline)", marginTop: 4 }}>
                <AccountMenu variant="menu" />
              </li>
              <li className="px-4 pb-2 pt-3">
                <Button variant="primary" href={NAV_CTA.href} style={{ width: "100%" }}>
                  {NAV_CTA.label}
                </Button>
              </li>
            </ul>
          </nav>
        </MobileMenu>
      </div>
    </header>
  )
}
