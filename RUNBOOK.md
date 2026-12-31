# RUNBOOK — ai-foundry-byu-website

The public site at **https://aifoundry.byu.edu** (Vercel, Next.js).
Repo: `ai-foundry-byu/website`, an **org** repo. Scott Murff (`sdmurff`) is an admin.
Vercel project: `website` in `sdmurffs-projects`.

## Changes reach `main` by pull request (read this before you push)

**Scott Murff (`sdmurff`) is exempt** and pushes straight to `main`, with no pull request or video. This section is for everyone else.

Since 2026-11-19 `main` is protected. Every change goes out as a pull request
that someone other than its author approves (Scott, or another collaborator),
with two checks passing: **Build & Lint** (`ci.yml`) and **Demo video**
(`pr-demo.yml`). A direct push to `main` is refused; only the repo admins can
bypass it. Merging is what deploys: Vercel builds production from `main`.

1. **Branch**, never `main`: `git switch -c <short-name>`.
2. **Push the branch** over HTTPS as a collaborator with write access
   (`git push -u origin <branch>`; `gh auth status` shows who you are). Anyone
   with read access, or none, pushes to their own fork and opens the pull request
   from there: the repo is public, so forking needs no permission. Never put a
   token in `.git/config` or in a command line that ends up in a log.
3. **Record the demo video**: 10 to 60 seconds of the change as a visitor sees
   it, on the pull request's Vercel preview (the Vercel bot comments its link) or
   your local `npm run dev`. Narrate it or caption it. A Loom works, as does a
   screen recording.
4. **Open the pull request** (`gh pr create`). The template asks for three
   sections: **What and why**, **Demo** (drag the .mp4 or .mov into the
   description so GitHub hosts it, or paste the Loom link), and **Needs a careful
   look**. Nothing visible changed? The Demo section says
   `No visible change: <why>`. The Demo video check fails a pull request
   without one or the other.
5. **Wait for the approval**, then merge (`--no-ff` merge commit). An approval is
   withdrawn by any later push, so push fixes before asking. Verify prod below.

## Verifying a deploy

Vercel builds on merge to `main`; a deploy takes about two minutes. Check the
build itself, not just the GitHub checks (they can pass while Vercel fails):

```bash
vercel ls website --scope sdmurffs-projects      # top row: Production, Ready
curl -s -o /dev/null -w "%{http_code}\n" https://aifoundry.byu.edu/   # 200
```

If Vercel fails with "next/font/google queries have exactly one entry", the build
cache is stale: `vercel redeploy <failed url> --target production --scope
sdmurffs-projects`. Locally, `rm -rf .next` first.

## /jobs, retired

The VC jobs board (a separate app on JD Davenport's Vercel account) was retired
2026-10-20. `/jobs` redirects to the home page and `/api/jobs/*` answers 410;
`next.config.ts` has the history.

## Databases

The site has no database of its own. Since 2026-12-18 it does not use the old
Supabase project in JD Davenport's personal account (its useful rows were copied
to the Strategy database and archived in OneDrive `AI Foundry/_archive/`). Forms
post to the Strategy app: `/contact` and `/network` to `/app/api/contact`, the
competition forms to `/api/competition*` with `APP_SUPABASE_URL` /
`APP_SUPABASE_SERVICE_KEY`.

## `npm run build` fails locally but passes in CI — check `NODE_ENV` first

**Symptom.** `next build` compiles fine, then dies during static export:

```
✓ Compiled successfully
Error occurred prerendering page "/_not-found"
TypeError: Cannot read properties of null (reading 'useContext')
Export encountered an error on /_not-found/page, exiting the build.
```

**Cause.** `NODE_ENV=development` is exported in the shell. Next says so, one line
into the output, and it is easy to scroll past:

```
⚠ You are using a non-standard "NODE_ENV" value in your environment.
```

React then resolves a development copy inside a production export and the
prerender of the framework's own `/_not-found` boundary blows up on a null
dispatcher. Nothing is wrong with the page — it is Next's built-in one.

**Fix.** Build with the value the deploy actually uses:

```bash
env NODE_ENV=production npm run build
```

Verified 2026-08-26: identical tree, `NODE_ENV=development` exits 1,
`NODE_ENV=production` exits 0 with 15/15 static pages.

**Do not** chase this into the Node version. It has been blamed on Node 26
before and that was wrong — Node 26.0.0 builds this repo clean. It is the
environment variable, and CI passes precisely because CI does not set it.

## Internal pages and their tokens

One route is deliberately unlisted, `noindex`, and fail **closed** — if the
token env var is unset, every request 404s, so a misconfigured deploy hides the
page rather than exposing it.

| Route | Env var | Audience |
|---|---|---|
| `/brief?k=…` | `BRIEF_TOKEN` (or the older `OPS_TOKEN`) | The advisory board standing report. |

`/ops` and `/board` were deleted 2026-12-18; they read the old database.

A token in a query string is obscurity, not security — it leaks through
referrers, history, and any log that keeps full URLs. That is acceptable for
numbers that are embarrassing rather than sensitive. **Do not put anything
private about a person on it.**
