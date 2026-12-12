# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # next dev --turbopack (http://localhost:3000)
npm run build    # next build — static export to ./out
npm run lint     # next lint (eslint.config.mjs)
```

There is no test suite. Type-check with `npx tsc --noEmit`.

## Architecture

Personal portfolio site: Next.js 15 (App Router) + React 19 + Tailwind CSS v4 + framer-motion, deployed on Netlify.

- **Static export**: `next.config.ts` sets `output: "export"` and `images.unoptimized`. No server runtime — no API routes, no server-side data fetching. Anything dynamic (e.g. the Medium blog feed) must happen client-side. `public/_redirects` rewrites everything to `/index.html`.
- **Layout**: `app/layout.tsx` renders the sticky `Navbar` and `Footer` around every page, so pages only wrap content in `PageShell` (+ `PageHeader` on inner pages). The home page is `Hero` + `AboutSection`, which composes `app/components/sections/*` (Summary, Experience, Projects, Skills, Education).
- **Two `components` dirs, two `lib` dirs** (both resolve via the `@/*` → repo root alias):
  - `app/components/` and `app/lib/` — site-specific code.
  - `components/ui/` and `lib/utils.ts` — shadcn/ui output (`components.json`, style `base-nova`, built on `@base-ui/react`). `cn()` lives in `lib/utils.ts`; add new shadcn components via the shadcn CLI.
- **Content is data-driven**: all resume content (summary, stats, experience, projects, skills, stack page, education) lives in `app/lib/data.ts`, typed by `app/lib/types.ts`; contact details and social URLs live in `app/lib/constants.ts`. Update content there, not in components. `public/resume.pdf` is a separate file and must be replaced manually when the resume changes. `shared/Metrics.tsx` auto-bolds numbers in bullet text.
- **Blog feed** (`blogSection.tsx`): fetches the Medium RSS feed in the browser through a CORS proxy (`MEDIUM_CORS_PROXY`) and parses it with `parseRSSXML` in `app/lib/utils.ts` (uses `DOMParser`, so client-only).
- **Contact form**: no backend; `buildLinkedinMessageUrl` builds a pre-filled LinkedIn compose URL.
- **Theming**: `next-themes` (class-based dark mode, `@custom-variant dark` in `app/globals.css`). Warm-neutral + teal oklch tokens are defined in `:root` and `.dark`; use semantic tokens (`bg-background`, `text-primary`, `border-border`) so both modes work. Custom utilities (`.eyebrow`, `.surface`, `.surface-hover`, `.hero-wash`, `.bg-grid`, `.animated-link`) live in `@layer components` — keep them there or they will override Tailwind utilities. Fonts: Inter (`--font-inter`) and JetBrains Mono (`--font-jetbrains`), set on `<html>`.
- **Case studies**: `app/projects/[slug]/page.tsx` is statically generated from `PROJECTS` in `data.ts` (`generateStaticParams`, `dynamicParams = false`). A project's optional `architecture: string[]` renders a flow diagram; leave it unset rather than inventing details.
- **Preview image**: `app/opengraph-image.tsx` / `twitter-image.tsx` render `app/lib/og.tsx` at build time (no file extension in `out/`, so `netlify.toml` sets `Content-Type`).
- **Contact channels**: `contactSection.tsx` supports email (mailto), LinkedIn (pre-filled compose URL) and X (copies message, opens profile — X can't pre-fill a DM without a numeric user id).
- **Dev cache**: don't run `npm run build` while `npm run dev` is running — both write `.next/` and the dev server breaks. Build in a copy or stop dev first.
- `/newsletter` is a placeholder route that isn't linked from the nav.
