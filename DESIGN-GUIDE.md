# Kumi · Design Guide

> Obsidian matte surfaces. Purposeful telemetry colors. Eased tween motion. Zero glassmorphism. Zero bold body type.
>
> This is the canonical design contract for Kumi UI (`https://github.com/Aethlon/Kumi-UI`, MIT). Root [`AGENTS.md`](./AGENTS.md), `@kumi/tokens`, components, motion, and docs must agree with this file.

---

## 1 · Principles

| Principle | Rule |
|---|---|
| **Depth** | Created via obsidian-ash surface contrast (`#09090b` → `#141416` → `#1d1d22`) and flat `1px` hairline rings — never glassmorphism, backdrop blur, or murky stacked drop shadows. |
| **Hierarchy** | Established via typographic tone (`muted-foreground` → `foreground`), tabular OpenMono telemetry strips, and `font-semibold` headings (`font-bold` forbidden). |
| **Surfaces** | Opaque and matte (`bg-background`, `bg-card`). Interactive stages use a subtle `20px × 20px` dotted canvas well (`border border-border/35 bg-background/85`). Zero card-inside-card shadow stacking. |
| **Color & Telemetry** | Calm obsidian base chrome paired with purposeful semantic accents: `--brand` (`#3b82f6` sky blue dark / `#2563eb` light) + `--rx-sky`, `--rx-emerald`, `--rx-amber`, `--rx-rose`, `--rx-violet`, `--rx-cyan`, `--rx-orange` for live states, graph connectors, `AgentMark` tiles, `CitedAnswer` sentence focus, and `LatticeLoader` matrices. |
| **Borders & Shape** | Base `--radius: 0.5rem` (8px). Crisp micro geometry (`rounded-md` / `rounded-lg` controls, `rounded-2xl` panels max). Hairlines stay whisper-thin (`border-border/25` to `border-border/35`). |
| **Motion** | Eased tweens only (`--ease-snappy`, `--ease-smooth`, `--ease-spring` overshoot curve, `--ease-exit`). Zero spring physics. Continuous looping on kinetic showcases (`BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Carousel`, `LatticeLoader`). |
| **Theming** | `"dark"` ash-black is default (`:root` + `ThemeProvider`). Light overrides cleanly via `.light` / `[data-stage-theme="light"]`. Components consume semantic/system tokens only. |
| **Typography** | Fully `rem`-scaled. Raising `html { font-size }` scales every component proportionally. |

---

## 2 · Token architecture (`packages/tokens/src/`)

Three strict layers, one direction of dependency:

```
PRIMITIVES   packages/tokens/src/primitives/*   (--s02-* raw palette, --radius, hairlines)
     ↓
SEMANTICS    packages/tokens/src/semantic/*     (--background, --card, --brand, --rx-*, --chart-*)
  + THEMES   packages/tokens/src/themes/*       (.light / [data-stage-theme="dark"] overrides)
     ↓
COMPONENTS   consume semantic + system tokens only (never --s02-* or raw hex)
```

### 2.1 · Primitives (`--s02-*`)

| Group | Tokens | Purpose |
|---|---|---|
| Neutral · dark end | `--s02-abyss`, `--s02-ash`, `--s02-charcoal`, `--s02-graphite`, `--s02-smoke`, `--s02-ghost` | Obsidian surface & ink ladder |
| Neutral · light end | `--s02-paper`, `--s02-white`, `--s02-haze`, `--s02-mist`, `--s02-slate`, `--s02-ink` | Clean light surfaces & text |
| Brand & Telemetry | `--s02-sky`, `--s02-emerald`, `--s02-amber`, `--s02-rose`, `--s02-violet`, `--s02-cyan`, `--s02-orange`, `--s02-teal` | Semantic statuses, graph edges, loaders & citations |

### 2.2 · Semantic contract

| Token | Dark Default | Light | Use |
|---|---|---|---|
| `--background` / `--foreground` | `--s02-abyss` (`#09090b`) / `--s02-ghost` | paper / ink | Canvas & primary text |
| `--card` / `--popover` | `--s02-ash` (`#141416`) | white | Flat elevated containers & popovers |
| `--primary` / `--primary-foreground` | `--s02-ghost` / `--s02-abyss` | ink / white | Primary solid inverted CTA |
| `--secondary` | `--s02-ash` | haze | Secondary buttons & pills |
| `--muted` / `--muted-foreground` | `--s02-charcoal` (`#1d1d22`) / `--s02-smoke` | haze / slate | Subtle wells & secondary labels |
| `--accent` / `--accent-foreground` | `--s02-charcoal` / `--s02-ghost` | mist / ink | Option hover / `data-highlighted` states |
| `--destructive` | `--s02-rx-rose` (`#fb7185`) | `#e11d48` | Failed tasks, errors & destructive actions |
| `--border` / `--input` / `--ring` | hairline white alpha | dark ink alpha | Quiet dividers, input fills, focus rings |
| `--brand` / `--brand-foreground` | `#3b82f6` / `#ffffff` | `#2563eb` / `#ffffff` | Live running indicators, active pathways, toggles |
| `--rx-sky` / `--rx-emerald` / `--rx-amber` / `--rx-rose` / `--rx-violet` / `--rx-cyan` / `--rx-orange` | vivid dark telemetry | balanced saturated light | Running / Done / Needs approval / Failed / Agents / Canvas nodes |
| `--chart-1..5` | sky, emerald, violet, amber, rose | synced semantic hues | Chart & waterfall series |
| `--overlay` | `rgb(0 0 0 / 80%)` | ink 40% | Dialog & modal backdrops (solid, no blur) |

### 2.3 · System tokens

- **Radius:** `--radius: 0.5rem` (8px) → crisp `rounded-md` / `rounded-lg` / `rounded-2xl`
- **Elevation:** `--shadow-surface`, `--shadow-card`, `--shadow-modal` (1px hairline inner/outer rings, minimal vertical shadow)
- **Easing & Durations:** `--ease-snappy` (250ms), `--ease-smooth` (550ms), `--ease-spring` (320ms cubic-bezier overshoot tween), `--ease-exit` (320ms), plus `--duration-layout` (450ms)

---

## 3 · Typography & Iconography

- **Typefaces:** `Inter` carries UI copy (`font-normal` default; `font-semibold` headings only; **`font-bold` forbidden**; `font-emphasis` italic for 1–2 headline accent words); `OpenMono` (`font-dotmatrix`, weight 500) carries telemetry IDs, timestamps, counters, percentages, badges, and keyboard caps.
- **Icons:** `@kumi/icons` (`packages/icons/src/index.ts`) wrapping **`@phosphor-icons/react`** at **`size={16}`**, **`weight="light"`**, `color="currentColor"`. Direct Phosphor imports in `packages/ui` or `apps/docs` must also keep `weight="light"` unless intentionally solid (`fill`).

---

## 4 · Motion, Looping & Base UI Interaction Laws

- **Eased tweens only (`no type: "spring"`):** Entrances and exits use distinct curves; all motion honors `prefers-reduced-motion` (`choreography.css` + `<MotionConfig reducedMotion="user">`).
- **Loop animations naturally:** Kinetic components (`BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Carousel`, `LatticeLoader`) expose `loop` / `autoplayMs` defaults cleanly in demos — never rely on manual `"Replay"` buttons in previews.
- **Base UI `data-highlighted:` rule:** `@base-ui/react` items (`SelectItem`, `DropdownMenuItem`, `ComboboxItem`, etc.) receive **`data-highlighted`** on pointer hover and keyboard traversal (never `data-active`). Every item must style `hover:bg-accent/80 hover:text-foreground data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5` with `150ms` snappy transition.
- **Switch proportions:** `<Switch>` locks `p-0.5` track padding with matching thumb travel (`translate-x-4` / `translate-x-3`). Avoid arbitrary width overrides in consumer wrappers.

---

## 5 · Component Pages, Stage Canvas & Playground (`apps/docs/src/`)

- **Preview stage (`DemoFrame.tsx`):** Generous height (`min-h-[280px] sm:min-h-[340px]`), dotted obsidian canvas, fullscreen toggle (`Esc` exit), theme/device view toggles, and copy action — **no `"Live preview"` label** and **no `"Replay"` button**.
- **Customize panel below canvas (`DemoControls.tsx` + `packages/ui/src/playground.ts`):** Register configurable controls (`"chips"`, `"select"`, `"switch"`, `"slider"`, `"text"`) in `packages/ui/src/playground.ts` and read them via `useDemoValues(slug)`. `DemoControls` renders **below** `[data-stage-frame]` cleanly.

---

## 6 · Verification

Before completing any change:

```bash
npx tsc -p tsconfig.lib.json --noEmit
npm run check      # typecheck + oxlint + vitest + boundaries guard
npm run build:lib  # dist/index.js + dist/index.css + .d.ts
npm run build      # docs bundle
```
