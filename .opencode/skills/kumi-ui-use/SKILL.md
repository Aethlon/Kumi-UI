---
name: kumi-ui-use
description: Use when building or composing any UI in this repo with Kumi components, choosing a primitive, or importing @kumi/ui instead of hand-rolling markup.
---

# Kumi UI Use — Choose and Compose

Load this skill before writing any JSX that could use a shipped primitive.
Root law: `AGENTS.md`, `DESIGN-GUIDE.md`, `architecture/design-system.md`.

## 1. Inventory first — never duplicate a shipped primitive

- Kumi ships **1,289 components** in `packages/ui/src/<slug>/`, one folder
  per slug, across **11 families** (actions, forms, navigation, data display,
  overlays, feedback, layout, conversation, agents, developer, generative).
- Before building anything, search for an existing slug:
  `ls packages/ui/src/ | grep -i <word>`, then read its
  `docs/<slug>.mdx` and `registry.json` for props, variants, and deps.
- If a primitive exists, compose it. Never copy its markup, classes, or
  behavior into a new `div`/`button`/`input` with a different name.
- Inside `packages/ui/`, reuse a sibling via a **relative import**
  (e.g. `../button`) — never import from `apps/`, `packages/blocks/`,
  `packages/registry/`, or `@/`.
- Need two primitives together? Compose them in the consumer (or a block in
  `packages/blocks/` built from `@kumi/ui` only). Do not merge two folders.

## 2. Imports — exactly these entry points

```tsx
import { Button } from "@kumi/ui/button";        // per-slug, preferred in-repo
import { Button } from "@kumi/ui";               // published bundle root only
import "@kumi/ui/index.css";                     // once, at the app root
```

- In-repo code imports the per-slug path `@kumi/ui/<slug>`; the root
  `@kumi/ui` barrel is for the published bundle. Never both for one symbol.
- Import CSS once (`@kumi/ui/index.css` in apps; `@kumi/tokens` layers in
  repo packages). Missing CSS = unstyled components, not a reason to inline
  styles or add hex colors.
- Icons come from `@kumi/icons` (`@phosphor-icons/react`, `size={16}`,
  `weight="light"`, `color="currentColor"`). No Lucide, no emoji icons.
- Agent/telemetry primitives (`AgentMark`, `AgentStatusPill`,
  `AgentSurface`) live in `packages/ui/src/agent-ui.tsx`; import via the
  slug/barrel that re-exports them, do not reimplement the sigil or pill.

## 3. Tokens only — checkable bans

- Consume **semantic/system tokens only**: `bg-background`, `bg-card`,
  `bg-muted`, `bg-accent`, `text-foreground`, `text-muted-foreground`,
  `text-brand`, `border-border`, `shadow-[var(--shadow-*)]`, `bg-rx-*`.
- Forbidden in components: raw hex (`#141416`), raw `--s02-*` primitives,
  Tailwind palette classes (`bg-zinc-*`, `text-neutral-*`, `text-blue-*`),
  `dark:` variants, `backdrop-blur`/`backdrop-filter` (zero glassmorphism),
  `font-bold`, heavy stacked drop shadows.
- If a needed color/intent is not a semantic token, add the token in
  `packages/tokens/` (primitive → semantic → theme) — never hardcode it
  at the call site.
- Depth is flat: opaque obsidian matte (`#09090b` → `#141416` → `#1d1d22`
  via tokens) plus hairline rings `border-border/25`–`/35`. No blur fog.

## 4. Color with intent

- Structural chrome stays neutral ash. Color means something or it is absent.
- `--rx-*` hues go **on indicators only** — dot, badge, icon tile, bar
  segment, connector — never on body paragraphs or large surfaces:
  `emerald`=pass/done, `amber`=warning/needs-you, `rose`=error/failed,
  `sky`=info/live-neutral, `violet`=agent/memory, `cyan`/`orange`=secondary
  kinds, `--brand`=active/live path only.
- Every colored state also carries a **printed word** (or icon with an
  accessible name). Color is never the only signal.
- No decorative rainbow fills, no neon box-glows on static chrome, no
  gradients on buttons/cards (the aurora wash is the sole gradient).

## 5. Typography and shape roles

- `font-normal` (400): all body copy, labels, buttons, nav, entity names.
- `font-semibold` (600): display and section headings **only**.
- `font-dotmatrix` (OpenMono 500): telemetry — IDs, timestamps, counters,
  percentages, badges, kbd. Numbers that change use tabular alignment.
- `font-emphasis` (Inter italic): 1–2 accent words in a hero headline only.
- `font-bold`: forbidden everywhere. All sizes in `rem`, never arbitrary px.
- Radius base `--radius: 0.5rem` (8px): `rounded-md`/`rounded-lg` for small
  controls, `rounded-2xl` max for panels/cards. No pill-shaped cards
  (`rounded-[28px]`, `rounded-3xl` boxes).

## 6. Theme, touch, and width — non-negotiables

- Dark is the default (`ThemeProvider`/`apps/docs` init `"dark"`); light is
  the `.light` semantic remap. Never add a `dark:` branch to fake a theme.
- Touch targets are **min 44×44px** (rows ≥44px tall; icon buttons get a
  padded hit area larger than the glyph), with spacing between targets.
- Design **390px first**: no horizontal overflow at 390px, long content
  scrolls inside its container (`overscroll-contain`), sticky/fixed bars
  respect `env(safe-area-inset-*)`.
- No hover-only affordances: every hover state has a focus/active
  equivalent; tooltips never solely carry information on touch.

## 7. Composition checklist (run before finishing)

- [ ] Searched `packages/ui/src/` first; reused, not duplicated, primitives.
- [ ] Imports are `@kumi/ui/<slug>` (+ CSS once) or relative sibling only.
- [ ] Zero hex, `--s02-*`, palette classes, `dark:`, blur, or `font-bold`.
- [ ] Each `--rx-*`/`--brand` use is an indicator paired with a printed word.
- [ ] Typography uses only the four roles above; headings are the sole
      `font-semibold` text.
- [ ] Radius within `rounded-md`–`rounded-2xl`; depth is hairline, not shadow.
- [ ] 44px targets verified; layout checked at 390px with no h-overflow.
- [ ] Every state reachable: hover, focus-visible ring, active/pressed,
      disabled, loading/empty/error/success where the component offers them.
