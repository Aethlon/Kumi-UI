# AGENTS.md — Kumi · `packages/ui`

Local rules for `packages/ui`. Root [`../../AGENTS.md`](../../AGENTS.md), [`../../DESIGN-GUIDE.md`](../../DESIGN-GUIDE.md), and the [`architecture/`](../../architecture/overview.md) contract set win on any conflict; this file narrows them to this package.

## Local rules

- **One component per folder.** `packages/ui/src/<slug>/` holds exactly one component slug. No flat component files at the package root, and no second component hidden inside another folder.
- **Strict foundation imports.** Nothing in `packages/ui/` — source, tests, examples, or docs — may import from `apps/`, `packages/blocks/`, `packages/registry/`, or `@/`. Allowed internal imports: `@kumi/tokens/*`, `@kumi/utils`, `@kumi/hooks`, `@kumi/icons`, and relative sibling modules. See [package-boundaries.md](../../architecture/package-boundaries.md).
- **8-file folder contract (`tests/architecture.test.tsx`).** Every folder ships `<slug>.tsx`, `<slug>.variants.ts`, `<slug>.types.ts`, `<slug>.test.tsx`, `registry.json`, `index.ts`, `examples/*.tsx`, and `docs/<slug>.mdx` (zero duplicate re-exports across `.tsx` and `.types.ts`).
- **Tokens & visual discipline.** Consume semantic tokens and reactive telemetry hues (`bg-card`, `bg-muted`, `border-border/35`, `--brand`, `--rx-*`, `--radius: 0.5rem`). Never hardcode hex values, raw `--s02-*` primitives, palette classes (`bg-zinc-*`), `dark:` variants, glassmorphism (`backdrop-blur`), heavy stacked drop shadows, or `font-bold`.
- **Icons.** Import control glyphs from `@kumi/icons` (`@phosphor-icons/react`, 16px default, `weight="light"`, `currentColor`). Direct `@phosphor-icons/react` usage in rich components keeps `weight="light"`.
- **Base UI hover & proportion precision.**
  - `<SelectItem>`, `<DropdownMenuItem>`, `<ComboboxItem>`, etc. must style hover/focus highlights with **`data-highlighted:`** (plus `:hover`), NEVER `data-active:`.
  - Preserve balanced track padding (`p-0.5`) and thumb alignment inside `<Switch>`.
- **Motion & Looping.** Eased tweens only (no spring physics). Overlays always stage their entrance and exit (backdrop → panel → content stagger, faster accelerating exit) with the `s02-*` utilities per [`docs/OVERLAY-INTERACTION.md`](../../docs/OVERLAY-INTERACTION.md) §6; an overlay must never appear or vanish instantly. On mobile, sheets are full-width bottom surfaces with a real 44px grabber, snap points, drag-to-dismiss plus a 44px close button, safe-area padding and scroll lock; targets are 44px and nothing is hover-only (§7). Interactive/animated components (`BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Carousel`, `LatticeLoader`, etc.) support smooth continuous looping (`loop` / `autoplayMs`) with `prefers-reduced-motion` safety — do not rely on manual "Replay" buttons in examples.
- **Playground integration (`packages/ui/src/playground.ts`).** Register configurable props (`chips`, `select`, `switch`, `slider`, `text`) in `playground.ts` and read them via `useDemoValues(slug)` inside `examples/<slug>.tsx` so `DemoFrame` docks Customize controls cleanly **below** the preview stage.
- **Accessibility.** WCAG 2.2 AA, visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`), and test-verified keyboard behavior (`@testing-library/jest-dom/vitest` imported explicitly if matching DOM matchers under `tsconfig.lib.json`).

## Adding or upgrading a component

1. Prefer **upgrading motion, interactive polish, accessibility, and Base UI fidelity in existing components** over adding unnecessary standalone duplicates.
2. When adding a primitive: `node tooling/scripts/scaffold-component.mjs <slug> --category <cat>`, satisfy the 8-file contract, register in `packages/ui/src/index.ts`, `apps/docs/src/catalog.ts`, `apps/docs/src/componentDocsData.ts`, and `packages/ui/src/playground.ts` (when configurable).
3. Verify: `npx tsc -p tsconfig.lib.json --noEmit`, `npm run check` (`typecheck`, `lint`, `test`, `boundaries`), and `npm run build:lib`.
