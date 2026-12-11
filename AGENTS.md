# AGENTS.md — Kumi · Component Library

> **Obsidian matte surfaces. Purposeful telemetry signals. Eased tween motion. Zero glassmorphism. Zero bold body type.**
> This document is the single source of truth for every AI agent and contributor working in this repository (`https://github.com/Aethlon/Kumi-UI`, MIT License). Rules here override outdated habits unless explicitly instructed otherwise by the user.

**Stack:** React 19 + TypeScript · Tailwind CSS v4 (CSS-first tokens under `@kumi/tokens`) · `@base-ui/react` primitives · `motion` (eased tweens only) · `@kumi/icons` (`@phosphor-icons/react`, weight `light`).

---

## 0. Commands & Workspace Management

```bash
npm install           # install — THIS REPO IS npm-MANAGED
npm run dev           # showcase & docs app (Vite localhost)
npm run check         # tsc -b + oxlint + vitest + boundaries guard (mandatory)
npm run typecheck     # tsc -b
npm run lint          # oxlint
npm test              # vitest run (361+ suites, includes tests/architecture.test.tsx)
npm run boundaries    # package-boundary enforcement across all files
npm run build:lib     # library build → dist/ (index.js + index.css + .d.ts)
npm run build         # app build → dist/ (index.html + assets/*)
npm run registry      # regenerate shadcn registry, llms.txt & MDX artifacts
node tooling/scripts/scaffold-component.mjs <slug> --category <category>
```

> **IMPORTANT — use `npm`, not `bun`.** Package resolution, local `file:` specs, and scripts assume `npm`.
> **Verification before finishing ANY task:** `npx tsc -p tsconfig.lib.json --noEmit`, `npm run check` (0 errors across `typecheck`, `lint`, `test`, `boundaries`), `npm run build:lib`, and `npm run build` must all pass. Confirm new CSS utilities exist in compiled CSS (`dist/index.css` when packing `@kumi/ui`, or `dist/assets/*.css` for docs builds).

---

## 1. Design Philosophy

| Principle | Rule |
|---|---|
| Surfaces | **Opaque obsidian matte.** Dark surface ladder `#09090b` (abyss) → `#141416` (ash card) → `#1d1d22` (charcoal muted). **Zero `backdrop-filter`, zero `backdrop-blur`, zero glassmorphism.** Light mode maps through `.light` semantics only. |
| Depth & Borders | **Flat crisp hairline rings, zero stacked shadow mud.** Avoid nested card-inside-card heavy blurred drop-shadows (`DemoFrame`, `AgentGallery`, bento tiles use `border border-border/35 bg-card` or `bg-background/85`). Hairlines stay quiet (`border-border/25` to `border-border/35`); dotted canvas wells (`20px × 20px` obsidian dot grid) frame interactive stages. |
| Shape | **Crisp geometry.** Base `--radius: 0.5rem` (8px). Small controls = `rounded-md` / `rounded-lg`; panels/cards = `rounded-2xl` max. Never over-curve cards into pill shapes (`rounded-[28px]` / `rounded-3xl` boxes avoided). |
| Color & Signals | **Obsidian monochrome canvas + vibrant purposeful signals.** Keep structural chrome neutral ash; use `--brand` (`#a78bfa` dark / `#7c3aed` light — the rx-violet accent) and semantic reactive tokens (`--rx-sky`, `--rx-emerald`, `--rx-amber`, `--rx-rose`, `--rx-violet`, `--rx-cyan`, `--rx-orange`) with intent: live running telemetry, healthy passes, approvals, errors, SVG connectors, `AgentMark` sigils, inline citation clause focus, and `LatticeLoader` matrices. **No neon box-glows or decorative rainbow fills on static chrome.** |
| Typography | `font-normal` (400) for ALL body copy, buttons, labels, and entity names; `font-semibold` (600) strictly for display/section headings; `font-dotmatrix` (`OpenMono`, weight 500) for telemetry IDs, timestamps, counters, coordinates; `font-emphasis` (Inter italic) for 1–2 hero headline accent words. **`font-bold` is forbidden everywhere.** All type uses `rem`. |
| Motion | **Deliberate eased tweens only — zero spring physics.** Interactive & showcase animations (`BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Carousel`, `LatticeLoader`) loop smoothly without forcing users to click manual "Replay" buttons. Always honor `prefers-reduced-motion`. Overlays stage their entrance/exit (backdrop → panel → content) per `docs/OVERLAY-INTERACTION.md` §6 — never instant show/hide. Mobile overlays follow §7: bottom sheets with a real grabber, snap points, drag-to-dismiss plus a 44px close button, safe-area padding and scroll lock; 44px touch targets, no hover-only affordances. |
| Default Theme | **`"dark"` ash-black obsidian is the default** (`ThemeProvider` and `apps/docs/index.html` initialize to `"dark"` unless a user preference is stored in `localStorage`). |

---

## 2. Token Architecture (`packages/tokens/src/`)

Three strict layers (`packages/tokens/src/`), strictly one direction of dependency:

`primitives/` (`--s02-*`) → `semantic/` (`--background`, `--card`, `--brand`, `--destructive`, `--rx-*`, `--chart-1..5`) + `themes/` (`dark.css`, `light.css`) → `tailwind.css` & components.

**Non-negotiable token rule:** Components consume **only** semantic tokens and system tokens (`bg-background`, `bg-card`, `bg-muted`, `bg-accent`, `text-foreground`, `text-muted-foreground`, `text-brand`, `bg-rx-emerald`, `text-rx-amber`, `border-border`, `shadow-[var(--shadow-surface)]`) — **never** reference raw `--s02-*` primitives, raw hex values, Tailwind color palettes (`bg-zinc-*`, `bg-neutral-*`, `text-blue-*`), or `dark:` classes inside components.

### Key Semantics (Dark Default)

| Token | Value / Mapping (Dark) | Role |
|---|---|---|
| `--background` / `--foreground` | `--s02-abyss` (`#09090b`) / `--s02-ghost` (`#f4f4f5`) | Page canvas & primary ink |
| `--card` / `--popover` | `--s02-ash` (`#141416`) | Elevated flat containers & popovers |
| `--primary` / `--primary-foreground` | `--s02-ghost` / `--s02-abyss` | Primary inverted action button |
| `--muted` / `--muted-foreground` | `--s02-charcoal` (`#1d1d22`) / `--s02-smoke` | Subtle wells & secondary copy |
| `--accent` / `--accent-foreground` | `--s02-charcoal` / `--s02-ghost` | Hover/highlighted menu/option backgrounds |
| `--destructive` | `--s02-rx-rose` (`#fb7185` in dark) | Error/destructive actions & failed runs |
| `--brand` / `--brand-foreground` | `#a78bfa` (`#7c3aed` light, = `--rx-violet`) / `#ffffff` | Live agentic telemetry, primary active paths, Kumi accent |
| `--rx-sky` / `--rx-emerald` / `--rx-amber` / `--rx-rose` / `--rx-violet` / `--rx-cyan` / `--rx-orange` | Semantic telemetry hues | Graph edges, node kinds, `AgentMark` sigils, status pills (`Running`, `Done`, `Needs you`, `Failed`), citation clause focus |
| `--radius` | `0.5rem` (8px) | Crisp radius scale |
| `--shadow-surface` / `--shadow-card` / `--shadow-modal` | Hairline 1px border rings (`rgb(255 255 255 / 7..9%)`) | Subtle rim separation without fog blur |

### Motion Tokens (`packages/tokens/src/motion/choreography.css` + `packages/ui/src/motion.ts`)

- `--ease-snappy` (`cubic-bezier(0.25, 1, 0.5, 1)` · 250ms): hovers, tabs, switches, option highlights
- `--ease-smooth` (`cubic-bezier(0.22, 1, 0.36, 1)` · 550ms): entrances, reveals, layout shifts
- `--ease-spring` (`cubic-bezier(0.34, 1.4, 0.64, 1)` · 320ms): cubic-bezier overshoot tween ONLY for menus/popovers (never physics spring!)
- `--ease-exit` (`cubic-bezier(0.55, 0, 1, 0.45)` · 320ms): exits (must differ from entrance curve)
- Keyframe helpers: `s02-overlay-in/out`, `s02-pop-in/out`, `s02-menu-in/out`, `s02-list-in`, `s02-check-pop`, `s02-breathe`, `s02-lattice-dot`, `s02-marquee`.

**Forbidden:** `type: "spring"`, `bounce`, `animate-bounce`.

---

## 3. Typography Law

**Inter carries language; OpenMono (`font-dotmatrix`) carries telemetry & data.**

```
font-normal   (400) → default for ALL body copy, labels, controls, buttons, nav
font-medium   (500) → OpenMono medium data cells & explicit numeric readouts
font-semibold (600) → display and section headings ONLY
font-dotmatrix      → record IDs (#A013F), timestamps (08:42), counters, % metrics, badges, kbd
font-emphasis       → Inter italic for 1–2 accent words inside hero headlines ONLY
font-bold           → FORBIDDEN. Never use.
```

- Every font size stays relative (`rem`) so scaling `html { font-size }` scales the whole library proportionally. Never introduce arbitrary `px` text sizes in primitives unless micro metadata dictates tabular consistency.

---

## 4. Iconography (`packages/icons` & `@phosphor-icons/react`)

- Core library icons resolve through `@kumi/icons` (`packages/icons/src/index.ts`), built on **`@phosphor-icons/react`** (`size={16}`, **`weight="light"`**, `color="currentColor"`). Legacy `strokeWidth` props map explicitly inside `@kumi/icons`.
- Rich agentic primitives & docs pages may import icons from `@kumi/icons` or `@phosphor-icons/react` using **`weight="light"`** (`fill` only on intentional active state glyphs such as play/star indicators). Never introduce Lucide or unverified icon sets.

---

## 5. Motion, Looping & Interactive Animation Rules

- **Loop animated primitives cleanly:** Kinetic typography & telemetry showcases (`BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Carousel`, `LatticeLoader`, message streams) support continuous looping (`loop` / `loopDelayMs` / `autoplayMs`, pausing cleanly on hover/focus where interactive and collapsing cleanly under `prefers-reduced-motion`).
- **No manual `"Replay"` chrome clutter:** Never scatter `"Replay"` buttons in preview frames or animation demos — animations play on mount and loop calmly on their own cadence.
- **Tactile hover transitions:** Interactive cards, list rows, options, tabs, citations, and buttons should respond smoothly on hover (`150ms–250ms` `--ease-snappy`), e.g. `CitedAnswer` focusing exact cited clauses while dimming uncited sentences on source hover.

---

## 6. Component, Stage & Base UI Interaction Contract

### 6.1 Base UI State & Control Precision (Critical)

- **Menu & Select highlight state (`@base-ui/react`):** `<SelectItem>`, `<DropdownMenuItem>`, `<DropdownMenuCheckboxItem>`, `<DropdownMenuRadioItem>`, `<ComboboxItem>` emit **`data-highlighted`** (NOT `data-active`) during hover and keyboard traversal! Always style items with **`data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground`** and `transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)]`.
- **`Switch` geometry lock:** Keep `<Switch>` track padding (`p-0.5`), border contrast (`data-unchecked:border-border/60`), thumb proportion (`size-3.5` in `h-5 w-9` / `size-2.5` in `h-4 w-7`), and pixel translation (`translate-x-4` / `translate-x-3`). Never apply mismatched width/height overrides to `<Switch>` that orphan the thumb.
- **Avatar personality & fallbacks:** Example avatars should showcase expressive SVG/illustrated visuals via `<AvatarImage />` layered cleanly over `<AvatarFallback>` initials so avatars read vividly rather than plain gray circles.

### 6.2 Preview Stage & Playground Layout (`apps/docs/src/`)

- **Generous Dotted Stage Canvas (`DemoFrame.tsx`):** Every component preview mounts inside `[data-stage-frame]` (`rounded-2xl border border-border/35 bg-background/85`, `20px × 20px` subtle dot grid, `min-h-[280px] sm:min-h-[340px]`) even for compact controls (`Badge`, `Button`, `Switch`, `IconButton`).
- **No clutter tags or replay buttons:** Omit `"Live preview"` badges and `"Replay"` buttons on the stage header. Keep only clean utility actions: `Preview` / `Code` tabs, **`Fullscreen`** overlay toggle (`Esc` exits), `Theme` (`App`/`Dark`/`Light`), `View` (`Device`/`Width`), and `Copy`.
- **Customize Controls BELOW the Preview Canvas (ReactBits pattern):**
  - Register component props (`variant`, `size`, `disabled`, `pattern`, `tone`, `shape`, `speed`, etc.) in `packages/ui/src/playground.ts` (`ControlDef`: `"chips" | "select" | "switch" | "slider" | "text"`), consume them via `useDemoValues(slug)` inside `examples/*.tsx`, and let `DemoFrame` render `DemoControls` **below** `[data-stage-frame]` — never above the canvas or crammed inside the component demo card.

### 6.3 Package Architecture & 8-File Contract (`tests/architecture.test.tsx`)

1. Atomic primitives live in **`packages/ui/src/<slug>/`**, strictly one component folder per slug, consuming **only** foundations (`@kumi/tokens/*`, `@kumi/utils`, `@kumi/hooks`, `@kumi/icons`) — **never** importing from `apps/`, `packages/blocks/`, `packages/registry/`, or `@/`.
2. Required files per folder (verified by `tests/architecture.test.tsx`):
   - `<slug>.tsx` — component implementation (`data-slot="<slug>"`)
   - `<slug>.variants.ts` — `cva` variants (keep clean of component duplication)
   - `<slug>.types.ts` — public types (never re-export duplicates that clash with `<slug>.tsx` under `export *` `TS2308`)
   - `<slug>.test.tsx` — render, variant & interaction tests
   - `index.ts` — barrel re-exports (`TS2308`-clean)
   - `registry.json` — valid metadata (`name` matches slug, `type: "registry:ui"`)
   - `examples/<slug>.tsx` — default & interactive examples (plus playful/expressive visuals where helpful)
   - `docs/<slug>.mdx` — props, accessibility & usage guide
3. Register new components in: `packages/ui/src/index.ts`, `apps/docs/src/catalog.ts`, `apps/docs/src/demos.ts` (glob/explicit entry), `apps/docs/src/componentDocsData.ts`, `packages/ui/src/playground.ts` (if interactive controls exist), and showcase relevant agent/workflow components in `apps/docs/src/pages/AgentGallery.tsx`.

---

## 7. Monorepo File Map

```
packages/
  tokens/src/        → CSS tokens: primitives/ → semantic/ → themes/ (dark/light) → motion/
  utils/src/         → cn() and framework-free helpers (@kumi/utils)
  hooks/src/         → reusable React hooks (@kumi/hooks)
  icons/src/         → @phosphor-icons/react wrappers, weight="light", size 16 (@kumi/icons)
  ui/src/
    agent-ui.tsx     → shared agent primitives (AgentMark, AgentStatusPill, AgentSurface)
    motion.ts        → eased tween presets (easeSnappy, easeSmooth, easeExit, staggerContainer)
    playground.ts    → interactive Customize definitions & useDemoValues()
    <slug>/          → 1 component per folder (8-file contract)
  blocks/            → composed sections built from @kumi/ui only
  registry/          → registry metadata contracts (never hand-edit generated manifests)
apps/
  docs/src/
    Viewer.tsx       → routes (/ landing full-bleed, /components, /components/:slug, /agents, /tokens, /docs)
    DemoFrame.tsx    → dotted canvas stage, Fullscreen portal, bottom Customize host
    DemoControls.tsx → docked Customize bar ("chips", "select", "switch", "slider", "text")
    pages/Overview.tsx & pages/landing/ → Hero, CanvasSpotlight (01), BentoArchitecture (02), Quickstart (03), OpenSource (04), Footer
    pages/AgentGallery.tsx → flat dotted-canvas showcase grids
tests/
  architecture.test.tsx → enforces 8-file component contract & package boundaries
  interactions.test.tsx → behavioral regression tests
  smoke.test.tsx        → barrel integrity & render smoke tests
tooling/scripts/        → boundaries checker, scaffold generator, registry & docs builders
```

---

## 8. Accessibility & Motion Safety

- **`prefers-reduced-motion`** is enforced twice: CSS collapse inside `@kumi/tokens` (`choreography.css`) and `<MotionConfig reducedMotion="user">` in `apps/docs`. New animations and loops must respect `useReducedMotion()` / `matchMedia("(prefers-reduced-motion: reduce)")`.
- Visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) are mandatory on every interactive element.
- Preserve Base UI keyboard & ARIA semantics (`Escape` exits fullscreen/modals, arrow traversal highlights `data-highlighted` items).

---

## 9. Open Source, Requests & Contributions

- **Repository & License:** `https://github.com/Aethlon/Kumi-UI` · **MIT Open Source**.
- **Feature & Component Requests:** Direct users cleanly to GitHub Issues (`https://github.com/Aethlon/Kumi-UI/issues/new`), tracking requests publicly and notifying requesters when shipped.
- **Contribution Focus:** Prioritize pull requests that elevate **motion polish, Base UI/keyboard interaction fidelity, accessibility, and refinements to existing components** over adding redundant or unused standalone components.

## Agentic skills

Project skills live in `.opencode/skills/` (index: `.opencode/skills/README.md`); load by trigger:
- `kumi-ui-use` — composing UI with shipped primitives; `kumi-component-authoring` — adding a component folder.
- `kumi-motion-interaction` — animations, overlays, gestures, living examples; `ui-taste` — general UI quality for any stack.
