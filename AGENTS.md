# AGENTS.md — Kumi · Component Library

> **Borderless. Matte. Motion-first. Zero glassmorphism. Zero bold type.**
> This document is the single source of truth for every AI agent and developer working in this repo. Every rule here is non-negotiable unless explicitly overridden by the user.

**Stack:** React 19 + TypeScript · Tailwind CSS v4 (CSS-first, no config file) · shadcn/ui latest ("base-nova" style) on Base UI primitives · `motion` (tween only) · Hugeicons.

---

## 0. Commands

```bash
npm install           # install — THIS REPO IS npm-MANAGED (see below)
bun run dev            # showcase app (localhost)
bun run build          # typecheck + showcase build
bun run build:lib      # library build → dist/ (index.js + index.css + .d.ts)
bun run typecheck      # tsc -b
bun run lint           # oxlint
bunx shadcn@latest add <component>   # add a new shadcn component (Base UI style)
```

> **IMPORTANT — use `npm install`, not `bun install`.** This repo's own `package.json` depends on its own published artifact (`@kumi/ui` → `file:kumi-ui-<version>.tgz`). bun 1.3.14 cannot resolve `file:` tarballs on a fresh lockfile ("failed to resolve"), and its global cache keys tarball installs by filename, serving stale content after repacks. npm handles both correctly. `bun run` scripts still work against npm's `node_modules`.

Verification before finishing ANY task: `bun run typecheck` and `bun run lint` must pass (0 errors). For component work, also `bun run build:lib` and confirm `dist/index.css` contains your new classes.

---

## 1. Design Philosophy

| Principle | Rule |
|---|---|
| Depth | Created via brightness variation, **not** blur, shadows, or borders |
| Hierarchy | Established via typographic tone (color + size) and **semibold display headings**; body text never bold |
| Surfaces | Opaque matte. No `backdrop-filter`, no `blur`, no glassmorphism. The aurora wash (`.aurora-bg`) is the one exception — it is a soft radial layer *behind* content, never a surface |
| Emphasis | Color shift from `muted-foreground → foreground`. Body never bold |
| Borders | **Borderless.** No visible borders anywhere. Separation comes from spacing and brightness; elevation from shadows. A hairline (`border-border/30`, `bg-border/40` separators, timeline rail) is allowed only where a divider is semantically required |
| Containers | Avoid visible boxes. Sections breathe through spacing and type |
| Motion | Deliberate, mechanical. Eased tweens only — **no spring physics, ever**. The aurora drift is one slow eased alternate (42s) |
| Color | Monochrome dominant. One solid accent hue (`--brand`) for live/agentic/data emphasis. **One gradient allowed: the aurora** (sky → flamingo → blush → sage) for page backgrounds and hero accent words — never buttons, cards, or surfaces |
| Theming | Dark is default (`:root`). Light overrides via `.light` class. **Components never hardcode colors** — tokens only |
| Typography | Fully dynamic — all sizes are rem; raise `html { font-size }` and the whole UI scales |

---

## 2. Token Layer (canonical: `DESIGN-GUIDE.md` §2)

Tokens live in `src/styles/system02.css`, imported by `src/index.css`. Three layers, one direction of dependency: **primitives** (`--s02-*`, theme-independent raw values) → **semantics** (the theme-aware shadcn contract below, plus Kumi extensions `brand`, `aurora-*`, `rx-*`) → **system** (radius, elevation, easing, durations). Dark is the default; `.light` remaps semantics only. Components must consume **only** semantic and system tokens — never a primitive, never raw hex, never Tailwind palette utilities (`bg-neutral-500`, `text-zinc-*`), never `dark:` variants.

### Primitive palette (`--s02-*`, fixed across themes)

| Group | Tokens |
|---|---|
| Neutral · dark end | `--s02-abyss` `--s02-ash` `--s02-charcoal` `--s02-graphite` `--s02-smoke` `--s02-ghost` |
| Neutral · light end | `--s02-paper` `--s02-white` `--s02-haze` `--s02-mist` `--s02-slate` `--s02-ink` |
| Brand | `--s02-teal` `--s02-teal-deep` `--s02-teal-ink` |
| Aurora | `--s02-sky` `--s02-flamingo` `--s02-blush` `--s02-sage` (+ `-deep`) |
| Reactive | `--s02-rx-*` (8 hues) |

The semantic layer picks which primitive a theme maps to. Never reference a primitive from a component.

### Semantic tokens → Tailwind utilities

| Token | Utility examples | Maps to (dark) |
|---|---|---|
| `background/foreground` | `bg-background text-foreground` | abyss / ghost |
| `card` | `bg-card` | ash |
| `popover` | `bg-popover` | ash |
| `primary` | `bg-primary text-primary-foreground` | ghost (reversed button: light bg, dark text) |
| `secondary` | `bg-secondary text-secondary-foreground` | ash |
| `muted/muted-foreground` | `bg-muted text-muted-foreground` | charcoal / smoke |
| `accent` | `bg-accent` (hover surfaces) | charcoal |
| `destructive` | `text-destructive` | smoke (monochrome — no red) |
| `border` | `border-border` | white 12% |
| `ring` | `ring-ring` | neutral-400 |
| `overlay` | `bg-overlay` | black 80% (backdrops, solid, never blurred) |
| `brand` | `text-brand`, `bg-brand` | accent hue — calm teal |
| `brand-foreground` | `text-brand-foreground` | on-accent text |
| `bg-brand/10` | badge tints | the LOUDEST the accent gets — 10% tint max |

### Brand accent (one solid hue)

The single non-monochrome element of Kumi: a calm teal (`--brand`). USE for: live/agentic emphasis, active timeline nodes (`data-active`/`data-running` on `TimelineMarker`), chart highlight series (`--chart-2` is the brand hue), live badges (`bg-brand/10 text-brand`).
NEVER use for: gradients of any kind, glow/shadow effects, button fills, large surfaces, headline text, navigation states. 95% of any UI stays monochrome; brand is a spice, not the meal. The aurora is a separate wash — see Design Philosophy.

### Elevation shadows (tokens — never inline)

- `shadow-[var(--shadow-modal)]` — modals, sheets, toasts: `0 20px 40px rgba(0,0,0,0.8), inset 0 1px 0 0 rgba(255,255,255,0.03)`
- `shadow-[var(--shadow-card)]` — cards
- `shadow-[var(--shadow-surface)]` — buttons (secondary), popovers, menus, kbd, small surfaces

### Radius

Base `--radius: 0.75rem` (12px). Buttons/small = `rounded-lg` (12px), cards/modals = `rounded-2xl` (16px). Never hardcode `rounded-[13px]` — use the scale.

### Motion eases (tokens, shared with `src/lib/motion.ts`)

- `var(--ease-snappy)` = `cubic-bezier(0.25, 1, 0.5, 1)` — micro-interactions, 0.25s
- `var(--ease-smooth)` = `cubic-bezier(0.22, 1, 0.36, 1)` — entrances, 0.55s
- `var(--ease-spring)` = `cubic-bezier(0.34, 1.4, 0.64, 1)` — gentle overshoot tween for menus/popovers, 0.32s (curve only, no physics loop)
- `var(--ease-exit)` = `cubic-bezier(0.55, 0, 1, 0.45)` — exits, 0.32s
- Durations: `var(--duration-micro)` 250ms · `var(--duration-enter)` 550ms · `var(--duration-exit)` 320ms · `var(--duration-menu)` 320ms · `var(--duration-menu-exit)` 200ms · `var(--duration-layout)` 450ms

Overlay animation utilities (defined in `src/styles/system02.css`): `s02-overlay-in/out`, `s02-pop-in/out` (fade + 8px y-shift — **no scale pop**, per Kumi v2).

---

## 3. Typography Law

One sans face + one data face: **Inter carries language, OpenMono carries data** (tabular alignment by design). Emphasis is Inter italic.

```
font-normal  (400)  → default for ALL body, labels, and muted copy        [Inter]
font-medium  (500)  → data text via font-dotmatrix, active states         [OpenMono]
font-semibold(600)  → display headings and section headings ONLY          [Inter]
font-dotmatrix     → IDs, timestamps, counters, coordinates, % (OpenMono)
font-emphasis     → occasional italic accent word in a heading            [Inter italic]
font-bold        → FORBIDDEN. Never use.
font-light (300)   → large display/body-lead only; never small text (illegible on dark)
```

### Scale

```
Display     → text-5xl/6xl  font-semibold  tracking-tighter   (hero titles)
Heading 1   → text-4xl      font-semibold  tracking-tight
Heading 2   → text-2xl      font-semibold  tracking-normal
Body Lead   → text-lg       font-normal
Body Base   → text-sm       font-normal (content, table rows)
Micro/Label → text-micro utility: text-xs font-mono tracking-widest uppercase text-muted-foreground
Data/Digit  → font-dotmatrix  text-xs/sm  (IDs, timestamps, counters)
```

### Rem scale (fully dynamic type)

Every type size is rem (Tailwind v4 default; no px text sizes exist anywhere). `html { font-size: 100% }` is the anchor in `index.css` — consumers raise it (112.5%, 125%) and the **entire UI scales**: type, spacing derived from rem, radii. Never add a px font-size to a component. For cascading letter reveals in heroes, use the showcase's `CascadeText` pattern (per-character stagger, `easeSmooth`).

### Data-face rules (OpenMono)

USE `font-dotmatrix` (OpenMono) for: record IDs (`#A013F`), timestamps (`00:04:12`), counters (`128 online`), coordinates (`37.77° N`), kbd keys.
DO NOT use for: headings, body copy, button labels, nav.

### Emphasis rules

USE `font-emphasis` (Inter italic semibold) for: at most ONE or TWO accent words in a hero/display heading — the `agentic` / `live` style words. DO NOT use for: body copy, labels, buttons, data. Prefer `font-emphasis` over plain `italic` so the weight stays consistent.

---

## 4. Iconography

**Hugeicons only** — `@hugeicons/react` + `@hugeicons/core-free-icons`. Never Lucide, never the deprecated `hugeicons-react` package.

Components import the mapped wrappers (lucide-compatible API) from `@/lib/icons`:

```tsx
import { XIcon, CheckIcon, ChevronDownIcon, SearchIcon } from "@/lib/icons"
```

Direct usage: `<HugeiconsIcon icon={Some01Icon} size={16} strokeWidth={1.2} color="currentColor" />`. **`strokeWidth` is always 1.2.** Verify any new Hugeicons name exists in `node_modules/@hugeicons/core-free-icons/dist/types/` before importing.

---

## 5. Motion System

**No spring physics anywhere.** All transitions are eased tweens.

- Micro (buttons, tabs, rows, icons): `easeSnappy` (0.25s, `ease-[var(--ease-snappy)]` in CSS)
- Entrances (modals, reveals): `easeSmooth` (0.4s)
- Exits: `easeExit` (0.25s) — always a different curve than the entrance
- Buttons: scale physics via **CSS only** — `transition-[transform,background-color,color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:scale-[1.015] active:scale-[0.985] disabled:hover:scale-100`. Ghost/link: color transitions only, no scale.
- List/grid reveals: `staggerContainer` + `fadeUp` from `@/lib/motion` (used with `motion/react` in the showcase)
- Overlays: `s02-pop-in`/`s02-pop-out` CSS utilities on `data-open`/`data-closed` (Base UI)
- Aurora: `.aurora-bg` is two blurred light layers (`::before`/`::after`, screen blend) drifting via `s02-aurora-a`/`s02-aurora-b` (36s/48s, `easeSmooth`, alternate, honors `prefers-reduced-motion`)

**Forbidden:** `type: 'spring'`, `bounce`, any `animate-bounce`.

---

## 6. Component Rules

### Adding a new component

1. `bunx shadcn@latest add <component>` (Base UI style — "base" in components.json)
2. Restyle it to Kumi (checklist below)
3. Add it to `src/lib/index.ts` barrel
4. Rebuild: `bun run build:lib`, verify CSS emitted
5. Add a showcase section in `src/App.tsx`

### Component style checklist (every component, every time)

- [ ] No `font-bold`/`font-medium` — `font-normal`/`font-light` only, except semibold display/section headings
- [ ] No `backdrop-filter`/`backdrop-blur`/glassmorphism
- [ ] No colored surfaces (no red/green/yellow tints; destructive = muted monochrome)
- [ ] No visible borders — `border-border/30` hairline max (Marker border variant, timeline rail, separators); `border-transparent` only as a focus-visible ring target
- [ ] No `dark:` classes, no hardcoded hex, no `bg-neutral-*`/`text-zinc-*` palette utilities
- [ ] Icons from `@/lib/icons` (Hugeicons), `strokeWidth 1.2`
- [ ] No springs; overlays use `s02-*` utilities with data-open/data-closed
- [ ] Backdrops use `bg-overlay`; modals use `bg-card shadow-[var(--shadow-modal)]`
- [ ] IDs/timestamps/counters use `font-dotmatrix` (OpenMono)
- [ ] Labels use `text-micro` (uppercase, mono, wide tracking)
- [ ] Focus rings: `focus-visible:ring-3 focus-visible:ring-ring/50` (visible, not removed)
- [ ] Ghost inputs: no border box, no `focus-visible:ring-0` on valid state — invalid state uses `aria-invalid:` ring
- [ ] Brand accent only for live/agentic/data emphasis — never button fills or large surfaces
- [ ] Aurora (`.aurora-bg`/`.text-aurora`) is the ONLY gradient — backgrounds and hero accent words, never buttons, cards, or surfaces; no glows, no `font-script`

---

## 7. Theming & Dynamic Fonts

- **Dark is default** (`:root` in `src/index.css`); light theme = `.light` class override of the same tokens. Add themes by adding another selector block that overrides the same variables — never edit components.
- Exactly one brand hue (teal `--brand`), fixed in both themes. There is no accent picker, no accent-attribute overrides, and no accent API on `ThemeProvider`/`useTheme` — never add one.
- `ThemeProvider` (from `@/lib/theme`) toggles `.light`, persists to localStorage, respects `prefers-color-scheme`.
- Fonts: Inter (400-700 + italics) via Google Fonts `@import` in `index.css`; OpenMono (400/500, SIL OFL) via CDN `@font-face` in `system02.css`. Tokens: `--font-sans`/`--font-serif` = Inter, `--font-mono`/`--font-dotmatrix` = OpenMono.
- **Never** put theme-specific logic in components. If a color needs to change between themes, it's a token.

---

## 8. File Map

```
src/
  index.css             → ALL tokens, fonts, s02 utilities, base styles (edit here for any visual change)
  lib/
    utils.ts            → cn()
    motion.ts           → easeSnappy/easeSmooth/easeExit, staggerContainer, fadeUp, fadeIn, scaleIn
    icons.tsx           → Hugeicons wrappers (XIcon, CheckIcon, ...)
    theme.tsx           → ThemeProvider, useTheme
    index.ts            → public barrel (exports + css import)
  components/ui/        → shadcn/Base UI components, restyled to Kumi
                         (incl. marker, chart, sidebar, timeline, bubble, message,
                         message-scroller, empty, scroll-area, stepper, stat,
                         radial-progress, count-up, drawer, hover-card, toggle, ...)
  showcase/             → showcase app (Section, DemoCard, CascadeText, WorkShell,
                         AppSidebar, AgentRun, AgentConsole, AuthScreen,
                         RunDashboard, TokenPlayground)
  App.tsx               → showcase page (every component demonstrated)
vite.config.ts          → showcase app
vite.config.lib.ts      → library build (dist/index.js + index.css + .d.ts)
components.json         → shadcn config (style: base-nova)
```

## 9. Accessibility & Motion Safety

- **`prefers-reduced-motion`** is honored twice: a global CSS block in `index.css` collapses all animations/transitions, and `MotionConfig reducedMotion="user"` in `main.tsx` disables framer-motion animations for those users. New motion must never fight this.
- Focus rings (`focus-visible:ring-3 ring-ring/50`) are required on every interactive element — never removed.
- The showcase ships a skip-to-content link; keep it in place when restructuring `App.tsx`.
