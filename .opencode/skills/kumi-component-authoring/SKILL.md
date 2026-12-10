---
name: kumi-component-authoring
description: Use when adding or upgrading a component in packages/ui/src/<slug>/, scaffolding a new slug, or writing its registry, tests, example, or docs.
---

# Kumi Component Authoring — Add a Component

Load this skill when creating any new `packages/ui/src/<slug>/` folder or
materially upgrading an existing primitive. Law: `architecture/component-standard.md`,
`packages/ui/AGENTS.md`, `docs/INTERACTION-CONTRACT.md`.

## 1. Scaffold, then own only your folder

```bash
node tooling/scripts/scaffold-component.mjs <slug> --category <category>
```

- The scaffold creates the folder skeleton. Fill it; do not hand-create a
  parallel structure elsewhere.
- **Folder-only ownership during parallel work:** edit files only inside
  `packages/ui/src/<slug>/`. Do not edit `packages/ui/src/index.ts`,
  `apps/docs/src/catalog.ts`, `demos.ts`, `componentDocsData.ts`,
  `packages/ui/src/playground.ts`, or `AgentGallery.tsx` while other agents
  work in parallel — those shared files are regenerated/merged centrally.
- Used alone (no parallel work), register centrally after the folder passes
  §6: root barrel, docs catalog, demos, docs data, `playground.ts` (if
  configurable), and `AgentGallery.tsx` for agent/workflow components.
  Barrel additions are an integrator step, never a per-author race.

## 2. The 8-file contract (enforced by tests/architecture.test.tsx)

Every folder ships exactly these, all non-empty:

| File | Rule |
| --- | --- |
| `<slug>.tsx` | Implementation; `data-slot="<slug>"`; semantic tokens only |
| `<slug>.variants.ts` | `cva` variants defined/re-exported once; no dup class strings |
| `<slug>.types.ts` | Public props types, strict, no `any` on the public API |
| `<slug>.test.tsx` | Render + variant + interaction + keyboard tests |
| `index.ts` | Barrel for **this folder only**; TS2308-clean, no default-only |
| `registry.json` | Metadata per §3; `name` equals the folder slug |
| `examples/<slug>.tsx` | Runnable, interactive; ≥ default + one edge state |
| `docs/<slug>.mdx` | Install, usage, API table, variants, a11y, do/don't |

- No second component hidden inside another folder; no cross-folder
  re-exports from `index.ts`; no duplicate re-export between `.tsx` and
  `.types.ts` (that clash is TS2308).
- Imports: foundations only — `@kumi/tokens/*`, `@kumi/utils`,
  `@kumi/hooks`, `@kumi/icons`, relative siblings. Never `apps/`, `blocks/`,
  `registry/`, or `@/`. Icons: Phosphor `weight="light"`, size 16.

## 3. registry.json — honest metadata, no unearned claims

Required fields: `name`, `title`, `description` (one consumer sentence),
`category` (one controlled value), `version`, `status`, `tags`,
`dependencies`, `registryDependencies`, `capabilities`, `variants`.

- `status`: use **`stable`** only when §6 passes; otherwise `beta` /
  `experimental` / `deprecated`. New work ships `stable` with evidence.
- `dependencies`: real external npm deps only (e.g. `@base-ui/react`).
  `registryDependencies`: every `@kumi/*` item the consumer site needs —
  assume nothing transitive; list `@kumi/utils` etc. explicitly.
- `type: "registry:ui"`; `name` must equal the folder slug exactly.
- `capabilities.*` (`ssr`, `darkMode`, `keyboardNavigation`, `responsive`,
  `reducedMotion`): `true` **only with evidence** (test or manual checklist).
  In doubt, `false` plus a docs note. Never copy `true` from a template.
- `variants`: mirror `<slug>.variants.ts` exactly (group → allowed values).

## 4. Implementation rules inside the folder

- Behavior from `@base-ui/react` primitives where one exists; never
  hand-roll focus trapping, dismissal, or positioning a primitive owns.
- Style Base UI items with `data-highlighted:` (never `data-active:`):
  `data-highlighted:bg-accent data-highlighted:text-foreground
  data-highlighted:translate-x-0.5` + 150ms `--ease-snappy`.
- Tokens only: no hex, `--s02-*`, palette classes, `dark:`, `backdrop-blur`,
  `font-bold`, or components imported from outside foundations.
- `examples/<slug>.tsx` must *work*: interactive open/close/select/submit,
  ≥2 states (default + disabled/empty/loading/error), autoplay loop per
  `kumi-motion-interaction` when the component animates. No "Replay" button.

## 5. Tests — assert state, never wall-clock timing

- Cover render, variants, primary interaction, keyboard path, and ARIA
  (axe zero violations; visible `focus-visible:ring-3` never removed).
- Use **fake timers** and **pointer events** (`pointerdown/move/up/cancel`,
  `setPointerCapture` paths): threshold crossed → callback fired; moved
  10px → cancelled; Escape → cancelled. Assert `data-open`/`data-closed`,
  classes, and callbacks — never `setTimeout` durations or animation playback.
- Import `@testing-library/jest-dom/vitest` explicitly when using DOM
  matchers under `tsconfig.lib.json`.
- Overlays additionally: open, close via Escape, outside press, focus
  restore to trigger, reduced-motion-safe assertion (see OVERLAY-INTERACTION §8).

## 6. Verification — run scoped, then the gates

Run from repo root, in this order; fix before reporting done:

```bash
npx oxlint packages/ui/src/<slug>
npx vitest run packages/ui/src/<slug> --pool=threads
npx tsc -p tsconfig.lib.json --noEmit   # filter output to your slug if noisy
npm run boundaries
npx vitest run tests/architecture.test.tsx --pool=threads
```

- Full `npm run check` (typecheck + oxlint + vitest + boundaries) and
  `npm run build:lib` are the integrator's gate after central registration;
  still run them alone when not parallel-editing shared files.
- Confirm any new CSS utility exists in compiled output
  (`dist/index.css` for lib builds, `dist/assets/*.css` for docs builds).
- Definition of done: 8 files present, registry validates, keyboard contract
  implemented or marked `false`, dark+light at 320px and desktop, reduced
  motion renders the correct end state, capabilities match evidence.
