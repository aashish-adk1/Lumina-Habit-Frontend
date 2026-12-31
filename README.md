# Lumina Habit — Frontend

Lumina Habit is a habit-tracking web application focused on small, consistent
micro-habits. This repository contains the frontend: a Vite + React 19 +
TypeScript single-page app with a marketing site, an auth flow, and a full
dashboard workspace.

> This is a frontend-only build. Forms, auth, and habit data are currently
> mocked in the client — there is no backend or persistence layer yet.

## Tech stack

- **React 19** + **TypeScript** (strict, `verbatimModuleSyntax`)
- **Vite 8** with `@vitejs/plugin-react`
- **Tailwind CSS v4** (CSS-first config in `src/index.css`)
- **shadcn/ui** (`base-nova` style, primitives from `@base-ui/react`)
- **React Router v7** (`react-router-dom`)
- **react-icons** (`react-icons/lu` — Lucide set)
- **Inter Variable** via Fontsource (fallback for the licensed **Saans** brand
  font; see `src/index.css`)
- `cn` package for class merging

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

### Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Type-check (`tsc -b`) and build      |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

After any code change, run `npm run lint` and `npm run build` and fix any
failures before reporting back.

## Routes

Declared in `src/App.tsx`.

### Marketing

| Path             | Page              |
| ---------------- | ----------------- |
| `/`              | Landing page      |
| `/features`      | Features          |
| `/methodology`   | Methodology       |
| `/testimonials`  | Testimonials      |
| `/pricing`       | Pricing           |

### Auth

| Path       | Page                                      |
| ---------- | ----------------------------------------- |
| `/login`   | Sign in (Google button, email + password) |
| `/signup`  | Create account                            |

Auth screens use a split layout on desktop: form on the left, editorial panel
with the dashboard preview on the right. The forms are UI-only
(`preventDefault` on submit). Unknown routes redirect to `/login`.

### Dashboard

Wrapped in `DashboardLayout` (`/dashboard`).

| Path                   | Page                                        |
| ---------------------- | ------------------------------------------- |
| `/dashboard`           | Dashboard overview — today's habits, weekly overview, focus mode |
| `/dashboard/stats`     | Stats — consistency, time invested, patterns, benchmarks |
| `/dashboard/habits`    | Habits list with sorting                    |
| `/dashboard/habits/:id`| Habit detail                                |
| `/dashboard/focus`     | Focus timer (with pop-out window support)   |
| `/dashboard/settings`  | Profile, appearance, and notification settings |

## Project structure

```
public/                    Static assets (logo, dashboard previews)
src/
  App.tsx                  Route definitions
  main.tsx                 App entry + ThemeProvider
  index.css                Design tokens, theme variables, global styles
  components/
    Logo.tsx               Brand lockup (mark + wordmark)
    Navbar / nav           Shared navigation pieces
    ThemeToggle.tsx        Light/dark switch
    ui/                    shadcn/ui primitives (named exports)
  layouts/
    DashboardLayout.tsx    Dashboard shell (sidebar/nav, outlet)
  features/
    landing/               Marketing pages + sections
    auth/                  Auth pages, forms, fields, Google button
    dashboard/             Dashboard page, habit rows, week overview
    habits/                Habits list + detail, data, sort menu
    stats/                 Stats page, charts, CSV export helper
    focus/                 Focus timer page, dial, pop-out window
    settings/              Settings sections (profile, appearance, notifications)
    <feature>/components/  Feature UI (default exports)
    <feature>/pages/       Route-level components (default exports)
  lib/
    ThemeProvider.tsx      Class-based theme provider (`.dark` on <html>)
    theme.ts               `useTheme()` hook
  types/                   Ambient type declarations
```

## Design system

All design tokens live in `src/index.css` and are the single source of truth for
color, typography, radius, and motion.

- **Palette:** black, white, and gray. Minimal and monochrome. No decorative
  colors; `--destructive` is reserved for errors and the Google mark in
  `GoogleButton.tsx` is the only third-party color.
- **Typography:** Saans (licensed, Displaay) first in the stack with Inter
  Variable as fallback. Headings use tight tracking and semibold weight; body
  copy uses `text-muted-foreground`.
- **Shape:** radii derive from `--radius`; layouts are airy and editorial with
  hairline borders and generous whitespace.
- **Motion:** subtle transitions and `animate-float`, respecting
  `prefers-reduced-motion`.
- **Dark mode:** class-based via `.dark` on `<html>`. `useTheme()` from
  `src/lib/theme.ts` is the only way to toggle it. The choice persists in
  `localStorage` under `lumina-theme`, and `index.html` applies the saved theme
  before paint to avoid a flash.

## Assets

- `public/logo.png` — brand mark (`Logo.tsx` applies `dark:invert`).
- `public/dashboard-preview.png` — light dashboard preview.
- `public/dashboard-preview-dark.png` — dark dashboard preview.

Preview images are swapped per theme with Tailwind (`dark:hidden` /
`dark:block`) rather than CSS inversion.

## Contributing notes

- Use token utilities (`bg-background`, `text-foreground`, `border-border`, …)
  instead of raw palette classes or hardcoded colors.
- Use `react-icons/lu` for icons; do not add other icon libraries.
- Use Tailwind utilities only — do not add new CSS files.
- Feature components/pages use default exports; `components/ui` primitives use
  named exports.
- `src/features/landing/components/HeroDemo.tsx` is intentionally parked (not
  rendered) for future dashboard use. Keep the file; restyle to monochrome when
  integrating.
- Keep copy calm, direct, and behavioral-science-informed. Always refer to the
  product as "Lumina Habit".
- See `AGENTS.md` for the full working conventions.
