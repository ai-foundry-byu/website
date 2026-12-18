import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { RouteTransitions } from "@/components/RouteTransitions";
import { MotionRoot } from "@/components/motion/MotionPrimitives";
import "./globals.css";
import "./af-build.css";

/**
 * One family since type option B (approved 2026-12-17): IBM Plex Sans for
 * display, body and labels. Archivo (display) and IBM Plex Mono (code) are
 * no longer loaded; the AI FOUNDRY wordmark is drawn as SVG paths, so it
 * keeps its Archivo letterforms without the font. Tokens: globals.css.
 */
// Not a variable family on Google Fonts, so the weights are enumerated.
// 300 exists solely for body text on navy grounds (the optical fix).
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const TITLE = "AI Foundry | BYU Marriott School of Business";
const DESCRIPTION =
  "An AI-native product studio and consultancy, and an experiential learning program of the BYU Marriott School of Business. Students scope real projects and ship production systems for real clients.";

export const metadata: Metadata = {
  // byu-aifoundry.com currently serves a second live copy of this site from
  // another Vercel account. Until that redirects, this tells search engines
  // which host is authoritative and makes every OG/Twitter image URL absolute
  // against the official domain rather than whichever host served the page.
  metadataBase: new URL("https://aifoundry.byu.edu"),
  alternates: { canonical: "/" },
  // Subpages set only their own title; this appends the identification that
  // brand rules require, so "AI Foundry" never appears on its own.
  title: {
    default: TITLE,
    template: "%s | AI Foundry, BYU Marriott School of Business",
  },
  description: DESCRIPTION,
  // The hexagon-and-diamond icon, white on a navy tile (2026-11-17; source in
  // _brand-src/hex-diamond). The SVG is listed first
  // because browsers that understand it prefer it and it stays sharp at any
  // size; the PNG is the fallback for those that do not. src/app/favicon.ico
  // is picked up by Next automatically and covers everything older.
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BYU AI Foundry" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior is required as of Next 16. globals.css sets
    // scroll-behavior: smooth for the #quote anchor, and without this
    // attribute Next no longer suppresses it during route changes, so
    // navigating between pages would slowly glide instead of landing at top.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plexSans.variable} h-full antialiased`}
    >
      {/* RouteTransitions runs internal navigations through
          the View Transitions API; it replaces the curtain experiment here.
          Pages stay server-rendered: children cross the boundary as a
          ReactNode prop. Remove the wrapper to go back to plain routing. */}
      <body className="min-h-full flex flex-col">
        <noscript><style>{'.m-reveal{opacity:1 !important;transform:none !important;filter:none !important}'}</style></noscript>
        {/* MotionRoot sets reducedMotion="user" for the scroll-entrance
            system; the curtain handles reduced motion itself, outside it. */}
        <RouteTransitions>
          <MotionRoot>{children}</MotionRoot>
        </RouteTransitions>
      </body>
    </html>
  );
}
