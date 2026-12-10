# The Achyu Event Planner

A calm, intentional landing page for a boutique event-planning studio —
weddings, birthdays, parties and work events. Built with Next.js 16,
React 19, Tailwind CSS 4 and a handful of Radix UI primitives.

## What's inside

- **Hero** — split layout with a slow "breath-cycle" background image
- **What We Plan** — Weddings / Birthdays / Parties & Anniversaries / Work & Corporate
- **How We Work** — a 4-step process (Say hello → Plan together → Set up → You enjoy)
- **From Past Events** — a masonry gallery with Ken Burns hover zoom
- **Availability** — expandable calendar rows (venue + prerequisites)
- **Say Hello** — a free consultation form (posts to a mock API route)
- Opt-in scroll chime (Web Audio API), fade-up-on-scroll animations

No database. No auth. No AI. The consultation form posts to
`/api/consultation`, which just returns `{ success: true }`.

## Requirements

- Node.js 18.18+ (Node 20+ recommended)
- npm (or pnpm / yarn / bun — use whichever you prefer)

## Run it locally

```bash
# 1. unzip
unzip achyu-event-planner.zip
cd achyu-event-planner

# 2. install dependencies
npm install

# 3. start the dev server
npm run dev
```

Then open **http://localhost:3000** in your browser.

## Build for production

```bash
npm run build
npm run start
```

This serves the production build at http://localhost:3000.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4, Radix UI, lucide-react |
| Fonts | Cormorant Garamond (headings) + Inter (body), via `next/font` |
| Language | TypeScript |

## Project structure

```
src/
  app/
    layout.tsx              # root layout + fonts + metadata
    page.tsx                # the landing page (assembles all sections)
    globals.css             # theme tokens, colors, animations
    api/consultation/route.ts  # mock form endpoint
  components/
    site/                   # the page sections (hero, craft, process, gallery, …)
    ui/                     # the few shadcn/ui primitives used (input, select, …)
  hooks/use-toast.ts
  lib/utils.ts
```

## Customising

- **Colors / fonts / animations** live in `src/app/globals.css` (CSS variables
  like `--terracotta`, `--sage`, the `breath` keyframe, etc.).
- **Images** are defined in `src/components/site/images.ts` — swap the URLs
  there to use your own photos.
- **Event types, calendar slots, process steps** are plain data arrays at the
  top of their respective components (`craft.tsx`, `calendar.tsx`, `process.tsx`).

---

© The Achyu Event Planner. Made by hand, with care.
