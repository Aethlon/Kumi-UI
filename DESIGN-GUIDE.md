# Kumi · Design Guide

> Borderless. Matte. Motion-first. Zero glassmorphism. Zero bold type.
>
> This is the canonical design contract for Kumi's component library. Code,
> tokens, motion and docs must agree with this file. If they disagree, this file
> wins and the code is the bug.

---

## 1 · Principles

| Principle | Rule |
|---|---|
| **Depth** | Created via brightness variation and elevation shadows — never blur, borders or glassmorphism. |
| **Hierarchy** | Typographic tone (size + color) and semibold display headings. Body text is never bold. |
| **Surfaces** | Opaque and matte. No `backdrop-filter`. The aurora wash is the one exception: a light field *behind* content, never a surface. |
| **Emphasis** | Shift from `muted-foreground` → `foreground`. One brand hue for live/agentic/data. |
| **Borders** | Borderless by default. A hairline (`border-border/30`, `bg-border/40`) only where a divider is semantically required. |
| **Containers** | Avoid visible boxes. Sections breathe through spacing and type. |
| **Motion** | Deliberate, mechanical eased tweens. No spring physics, ever. |
| **Color** | Monochrome dominant. One solid accent (`--brand`). One gradient allowed: the aurora. |
| **Theming** | Dark is default. Light is a semantic override. Components never know which theme is active. |
| **Typography** | Fully rem-based. Raising `html { font-size }` scales the entire UI. |

---

## 2 · Token architecture

Three layers, one direction of dependency:

```
PRIMITIVES  --s02-*        raw values, theme-independent
    ↓
SEMANTICS   --background, --card, --brand …   theme-aware contract
    ↓
SYSTEM      --radius, --shadow-*, --ease-*, --duration-*
    ↓
COMPONENTS  consume semantics + system only
```

**The rule:** a component may never reference a primitive or a raw color.
It uses semantic utilities (`bg-card`, `text-muted-foreground`) or system
variables (`shadow-[var(--shadow-card)]`).

All tokens live in [`src/styles/system02.css`](../src/styles/system02.css), imported by `src/index.css`.

### 2.1 · Primitives (`--s02-*`)

Raw values. They never change between themes.

| Group | Tokens | Purpose |
|---|---|---|
| Neutral · dark end | `--s02-abyss`, `--s02-ash`, `--s02-charcoal`, `--s02-graphite`, `--s02-smoke`, `--s02-ghost` | Surfaces and text for dark theme |
| Neutral · light end | `--s02-paper`, `--s02-white`, `--s02-haze`, `--s02-mist`, `--s02-slate`, `--s02-ink` | Surfaces and text for light theme |
| Brand | `--s02-teal`, `--s02-teal-deep`, `--s02-teal-ink` | The one accent hue |
| Aurora | `--s02-sky`, `--s02-flamingo`, `--s02-blush`, `--s02-sage` (+ `-deep`) | The only gradient |
| Reactive | `--s02-rx-*` (8 hues) | One hue per reactive action family |

### 2.2 · Semantic contract

The shadcn-compatible names. Every component reads these. Dark values live on
`:root`, light on `.light`.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--background` | abyss | paper | Page |
| `--foreground` | ghost | ink | Primary text |
| `--card` / `--card-foreground` | ash / ghost | white / ink | Cards, modals |
| `--popover` / `--popover-foreground` | ash / ghost | white / ink | Menus, popovers |
| `--primary` / `--primary-foreground` | ghost / abyss | ink / white | Primary action (inverted) |
| `--secondary` / `--secondary-foreground` | ash / ghost | haze / ink | Secondary action |
| `--muted` / `--muted-foreground` | charcoal / smoke | haze / slate | Quiet surfaces / secondary text |
| `--accent` / `--accent-foreground` | charcoal / ghost | mist / ink | Hover surfaces |
| `--destructive` / `--destructive-foreground` | smoke / ghost | #4b4b52 / white | Destructive (monochrome — no red) |
| `--border` | white 12% | ink 14% | Hairlines only |
| `--input` | white 8% | ink 12% | Field fills |
| `--ring` | neutral 400 | neutral 600 | Focus rings |
| `--chart-1…5` | ghost, **brand**, smoke, … | ink, **brand**, slate, … | Data series |
| `--sidebar*` (8) | abyss-based | paper-based | App chrome |
| `--brand` / `--brand-foreground` | teal / teal-ink | teal-deep / white | Live, agentic, data |
| `--overlay` | black 80% | ink 40% | Modal backdrops |
| `--aurora-*` (4) | base hues | deep hues | The gradient |
| `--rx-*` (8) | base hues | deep hues | Reactive families |

### 2.3 · System tokens

| Group | Tokens |
|---|---|
| Shape | `--radius` (0.75rem) → `--radius-sm…4xl` derived in `@theme` |
| Elevation | `--shadow-surface`, `--shadow-card`, `--shadow-modal` |
| Easing | `--ease-snappy`, `--ease-smooth`, `--ease-spring`, `--ease-exit` |
| Duration | `--duration-micro` 250ms · `--duration-enter` 550ms · `--duration-exit` 320ms · `--duration-menu` 320ms · `--duration-menu-exit` 200ms · `--duration-layout` 450ms |

### 2.4 · Theme contract

- Dark is `:root`; light is `.light` + `[data-theme="light"]` on `<html>`
  (set together by `ThemeProvider`).
- Accent hue via `[data-accent]` on `<html>`: `teal` (default, attribute
  omitted), `azure`, `violet`, `rose`, `amber`. An accent remaps the
  `--brand` family only; the rest of the UI stays monochrome.
- A theme overrides **semantics only** — never primitives, never components.
- `ThemeProvider` + `useTheme` (`src/lib/theme.tsx`) expose
  `theme`/`setTheme`/`toggleTheme` and `accent`/`setAccent`, persisted in
  `localStorage` (`kumi-theme`, `kumi-accent`). Defaults: dark + teal;
  the initial theme respects `prefers-color-scheme`. `toggleTheme` flips
  dark ↔ light.
- To add a theme: add a selector block that remaps the semantic layer. Nothing else.

---

## 3 · Typography

Two faces, strict roles. **Inter carries language; OpenMono carries data.**
Inter (400–700 + italics) loads via a single Google Fonts `@import` in
`index.css`. OpenMono (Anomaly/OpenCode, SIL OFL 1.1, built on Iosevka)
loads via CDN `@font-face` in `system02.css` (Regular 400 + Medium 500) so
the shipped CSS works stand-alone. `--font-sans` / `--font-serif` resolve to
Inter; `--font-mono` / `--font-dotmatrix` resolve to OpenMono (the
`font-dotmatrix` class name is kept for compatibility). Base size anchor:
`html { font-size: 112.5% }` (18px) — raising it scales the whole UI.

| Weight / utility | Usage |
|---|---|
| `font-normal` (400) | Default for all body, labels, muted copy; active states, entity names |
| `font-medium` (500) | Active states; OpenMono Medium for data |
| `font-semibold` (600) | Display and section headings only |
| `font-dotmatrix` | IDs, timestamps, counters, coordinates, percentages — OpenMono |
| `font-emphasis` | One or two italic accent words in a heading — Inter italic semibold |
| `font-light` (300) | Large display / body-lead only; never small text (illegible on dark) |
| `font-bold` | **Forbidden.** |

Scale:

```
Display     text-5xl/6xl  font-semibold  tracking-tighter
Heading 1   text-4xl      font-semibold  tracking-tight
Heading 2   text-2xl      font-semibold
Body lead   text-lg       font-normal
Body        text-sm       font-normal
Micro       text-micro    (xs · tabular · widest · uppercase · muted)
Data        font-dotmatrix text-xs/sm
```

Rules:

- **Data text** — `.font-dotmatrix` (OpenMono, weight 500)
  for record IDs (`#A013F`), timestamps (`00:04:12`), counters
  (`128 online`), coordinates (`37.77° N`), kbd keys. Not for headings,
  body copy, button labels or nav.
- **Emphasis** — `.font-emphasis` (Inter italic semibold) for at most one
  or two accent words in a hero/display heading. Not for body copy,
  labels, buttons or data. Prefer it over plain `italic` so the weight
  stays consistent.

All sizes are rem. The rem anchor is `html { font-size: 112.5% }` (18px
base); raising it (e.g. 125%) scales the entire UI. Never add a px font
size to a component.

---

## 4 · Motion

**Eased tweens only. No spring physics, no bounce.** `--ease-spring` is a
gentle overshoot *curve* on a tween for menus/popovers — not an animated
spring (no physics loop).

| Token | Curve | Duration | Use |
|---|---|---|---|
| `--ease-snappy` | `cubic-bezier(0.25, 1, 0.5, 1)` | 250ms | Micro-interactions: buttons, tabs, rows, icons |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | 550ms | Entrances, reveals |
| `--ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | 320ms | Menus/popovers — gentle overshoot tween |
| `--ease-exit` | `cubic-bezier(0.55, 0, 1, 0.45)` | 320ms | Exits — always a different curve than the entrance |

Choreography utilities (CSS) and helpers (`src/lib/motion.ts`):

| Pattern | CSS | Motion helper |
|---|---|---|
| Overlay enter/exit | `s02-overlay-in` / `s02-overlay-out` | `easeSmooth` / `easeExit` |
| Popover enter/exit | `s02-pop-in` / `s02-pop-out` | `easeSmooth` / `easeExit` |
| Menu enter/exit | `s02-menu-in` / `s02-menu-out` | `easeSpring` / `easeExit` |
| List stagger | `s02-list-in` | `staggerContainer` |
| Check indicator | `s02-check-pop` | — |
| Running node | `s02-breathe` | — |
| Loading sweep | `shimmer-surface` | — |
| Aurora drift | `s02-aurora-a/b/c` (36s/48s/42s alternate) | — |

Rules:

- Buttons scale via CSS only: `hover:scale-[1.015] active:scale-[0.985]`, disabled states reset the scale. Ghost/link variants transition color only.
- Entrances and exits must use different curves.
- `prefers-reduced-motion` is honored twice: a global CSS collapse and `MotionConfig reducedMotion="user"` in the showcase. New motion must never fight it.

---

## 5 · Color usage

| Color | Allowed | Forbidden |
|---|---|---|
| Monochrome | Everything | `dark:` variants, palette utilities (`bg-neutral-*`), hardcoded hex in components |
| `--brand` | Live/agentic emphasis, active timeline nodes, chart highlight, `bg-brand/10` badges | Button fills, large surfaces, headline text, nav states, glows |
| Aurora | `.aurora-bg` backgrounds, `.text-aurora` hero accent words | Buttons, cards, surfaces, body copy |
| `--rx-*` | Reactive action families | Decorative use |

---

## 6 · Component conventions

Every component in `src/components/ui/`:

- Built on Base UI primitives (`@base-ui/react/*`), styled with `cva` + `cn`.
- Marks its root with `data-slot="<name>"`.
- Exports the component(s) + variants from a single file, re-exported by `src/lib/index.ts`.
- Uses Hugeicons from `@/lib/icons` at `strokeWidth={1.2}`.
- Focus is visible: `focus-visible:ring-3 focus-visible:ring-ring/50` (never removed).
- Ghost inputs: no border box. Invalid state uses `aria-invalid:` ring.
- Backdrops use `bg-overlay`; modals use `bg-card shadow-[var(--shadow-modal)]` with an `s02-*` enter/exit utility on `data-open`/`data-closed`.

### Authoring checklist

- [ ] No `font-bold` / `font-medium` (except semibold display headings)
- [ ] No `backdrop-blur`, glassmorphism, or colored surfaces
- [ ] No visible borders (`border-border/30` hairline max)
- [ ] No `dark:` classes, no hex, no Tailwind palette utilities
- [ ] Icons from `@/lib/icons`, stroke 1.2
- [ ] No springs; overlays use `s02-*` utilities
- [ ] IDs/timestamps/counters use `font-dotmatrix`
- [ ] Labels use `text-micro`
- [ ] Focus ring present and visible
- [ ] Brand accent only for live/agentic/data emphasis
- [ ] Tokens only — `grep -n "var(--s02-" src/components` returns nothing

### Adding a component

1. `bunx shadcn@latest add <component>` (Base UI style, `components.json` → `base-nova`).
2. Restyle against this guide.
3. Add it to `src/lib/index.ts`.
4. Add a demo in `src/docs/demos/<slug>.tsx` (the viewer picks it up automatically).
5. `bun run build:lib` and confirm the CSS emitted.
6. `bun run registry` to regenerate registry JSON.

---

## 7 · Accessibility

- Focus rings on every interactive element.
- Motion honors `prefers-reduced-motion`.
- Target contrast: WCAG AA for text. Light theme uses boosted contrast tokens for this reason.
- Overlays keep focus trapping and `aria-*` from Base UI; do not reimplement.
- The showcase ships a skip-to-content link; keep it.

---

## 8 · File map

```
src/
  index.css              Tailwind entry: fonts + imports, no tokens
  styles/system02.css    ALL tokens, base styles, s02 utilities, keyframes
  lib/
    utils.ts             cn()
    motion.ts            easeSnappy/easeSmooth/easeExit, staggerContainer, fadeUp…
    icons.tsx            Hugeicons wrappers
    theme.tsx            ThemeProvider, useTheme
    index.ts             public barrel
  components/ui/         Base UI components, restyled to Kumi
  docs/                  component viewer (preview + code per component)
  showcase/              full gallery compositions
  App.tsx                viewer entry
```

---

## 9 · Keeping everything in sync

The source of truth chain is:

```
DESIGN-GUIDE.md  →  src/index.css  →  components  →  viewer demos  →  registry.json
```

- **Design change** → edit this guide + tokens together in the same change.
- **Token change** → update `src/index.css`, the tables above, and `DESIGN-GUIDE.md` §2 in the same commit.
- **Motion change** → update `src/index.css`, `src/lib/motion.ts` and §4 together.
- **New component** → component + barrel export + viewer demo + registry entry in one commit.
- Verify with `bun run typecheck && bun run lint && bun run build:lib`.

Distribution (npm package + shadcn registry) is documented in
[REGISTRY.md](./docs/REGISTRY.md) and [README.md](./README.md).
