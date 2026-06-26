# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Note:** This project uses Next.js 16 — APIs and conventions may differ from older versions. Consult `node_modules/next/dist/docs/` before writing code and heed deprecation notices.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

**Next.js 16 App Router** with React 19, TypeScript (strict mode), and Tailwind CSS v4.

- `src/app/layout.tsx` — root layout; sets global fonts (Geist Sans + Geist Mono via `next/font/google`) and metadata
- `src/app/page.tsx` — home page (server component by default)
- `src/app/globals.css` — Tailwind entry point (`@import "tailwindcss"`); defines CSS custom properties for background/foreground colors and maps them into Tailwind's theme via `@theme inline`

**Routing:** file-system based under `src/app/`. Add `page.tsx` for routes, `layout.tsx` for shared shells, `loading.tsx`/`error.tsx` for suspense/error boundaries.

**Import alias:** `@/*` maps to `src/*` (e.g. `import Foo from "@/components/Foo"`).

**Tailwind v4 note:** Configuration is CSS-first — no `tailwind.config.js`. Customize via `@theme` blocks in `globals.css` instead.

**Fonts:** CSS variables `--font-geist-sans` and `--font-geist-mono` are injected on `<html>` and referenced in the Tailwind theme as `--font-sans` / `--font-mono`.

## TypeScript Skills

- Use strict TypeScript — `strict: true` is enabled; avoid `any`, prefer `unknown` with type narrowing
- Define prop types with `interface` for components, `type` for unions/intersections
- Use `React.FC` sparingly — prefer explicit return types (`JSX.Element` or `React.ReactNode`)
- Server components are async by default; mark client components with `"use client"` only when needed (event handlers, hooks, browser APIs)
- Use `as const` for static data (skill lists, nav items, etc.) to get literal types
- Prefer `satisfies` operator over type assertions when validating object shapes

```ts
// Preferred patterns
interface SkillCardProps {
  title: string;
  level: "beginner" | "intermediate" | "expert";
  icon?: React.ReactNode;
}

const SKILLS = ["TypeScript", "React", "Next.js"] as const;
type Skill = (typeof SKILLS)[number];
```

## Design Skills

- **Spacing:** use Tailwind's scale consistently — `gap-4`/`gap-6` for component internals, `gap-8`/`gap-12` for section spacing
- **Color:** rely on `bg-background` / `text-foreground` CSS variables (already wired in `globals.css`) for automatic dark mode; use `zinc` for neutral grays
- **Typography:** `text-sm` body, `text-lg`/`text-xl` for subheadings, `text-3xl`/`text-4xl` for headings; use `tracking-tight` on large headings
- **Responsive:** mobile-first — `sm:`, `md:`, `lg:` breakpoints. Default stack vertically, go horizontal at `sm:`
- **Interactive states:** always add `transition-colors` or `transition-all` with `hover:` and `focus-visible:` variants; use `rounded-full` for pill buttons, `rounded-xl` for cards
- **Accessibility:** use semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`); add `aria-label` on icon-only buttons; maintain color contrast ratios
- **Component layout pattern:**

```tsx
// Card pattern used across the portfolio
<div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
  {/* content */}
</div>
```
