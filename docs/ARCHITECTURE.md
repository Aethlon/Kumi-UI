# Architecture — @kumi/ui

How the library is layered, where things live, what invariants every
component must keep, and how a new component travels from source file to
published registry entry. Read this before adding or moving anything.

For the visual rules themselves (tokens, typography, motion curves) see
[`DESIGN-GUIDE.md`](../DESIGN-GUIDE.md) and
[`AGENTS.md`](../AGENTS.md). For registry consumption see
[`REGISTRY.md`](./REGISTRY.md). For component-folder conventions see
[`src/components/ui/README.md`](../src/components/ui/README.md).

## Layers

Dependencies flow one way: each layer may import from layers below it,
never from above.

```
┌─────────────────────────────────────────────────────────────────┐
│ 4 · Viewer / docs    showcase app, MDX guides, demos            │
│    src/showcase, src/docs (catalog, demos, mdx)                 │
├─────────────────────────────────────────────────────────────────┤
│ 3 · Domain components                                          │
│    agents · conversation · composer · developer ·             │
│    intelligence · generative                                    │
├─────────────────────────────────────────────────────────────────┤
│ 2 · Primitives & surfaces                                      │
│    core · forms · navigation · overlays · data display          │
├─────────────────────────────────────────────────────────────────┤
│ 1 · Foundations                                                │
│    tokens (system02.css) · utils · motion · icons · theme       │
└─────────────────────────────────────────────────────────────────┘
```

1. **Foundations** — theme-independent raw values and shared helpers.
   `src/styles/system02.css` (primitives → semantics → system tokens),
   `src/lib/utils.ts` (`cn()`), `src/lib/motion.ts` (eased-tween
   presets), `src/lib/icons.tsx` (Phosphor wrappers, `weight="light"`),
   `src/lib/theme.tsx` (`ThemeProvider` / `useTheme`).
2. **Primitives & surfaces** — the shadcn/Base UI core set plus everyday
   composites: Core, Forms, Navigation, Overlays, Data display.
3. **Domain components** — product-shaped components built *from*
   primitives: Conversation, Composer, Agents, Developer,
   Intelligence, Generative.
4. **Viewer / docs** — the showcase app (`src/showcase`, `src/App.tsx`)
   and generated MDX guides (`src/docs`). Nothing in layers 1–3 imports
   from this layer.

The category names above are canonical: they are the `Category` union in
`src/docs/catalog.ts`, the group banners in the public barrel
`src/lib/index.ts`, and the `CATEGORY_CONTEXT` keys in
`scripts/build-mdx-docs.mjs`. Keep all three in sync when adding one.

## Directory map

```
src/
  index.css                 Tailwind entry + @source scans + token import
  styles/system02.css       3-layer token architecture (see DESIGN-GUIDE)
  lib/
    index.ts                public barrel — grouped by category
    utils.ts  motion.ts  icons.tsx  theme.tsx     foundations
  components/ui/            286 flat component files (see ui/README.md)
  hooks/use-mobile.ts       registry hook used by sidebar
  docs/
    catalog.ts              slug → title, description, category (source of truth)
    componentDocsData.ts    curated API / a11y / motion tables per slug
    demos/<slug>.tsx        live demo (drives MDX Usage snippets)
    mdx/<slug>.mdx          generated guides (do not hand-edit short ones)
  showcase/                 showcase-only building blocks (Section, DemoCard…)
  App.tsx                   showcase page

scripts/
  build-registry.mjs        scan ui/*.tsx → registry.json
  build-llms.mjs            registry.json → public/llms.txt
  build-mdx-docs.mjs        catalog + demos → src/docs/mdx/*.mdx

tests/                      vitest suites (smoke, interactions)
public/r/                   shadcn-build output (per-item registry JSON)
registry.json               generated — never edit by hand
```

Two build entries share the barrel: the showcase app
(`vite.config.ts`) and the library build (`vite.config.lib.ts`, entry
`src/lib/index.ts`, `preserveModules` → `dist/`). The barrel must stay a
pure re-export surface: `import "../index.css"` plus `export … from …`
lines, nothing else.

## Invariants (non-negotiable)

Every component, every time. Full checklist: `AGENTS.md` §6.

- **Tokens only.** Consume semantic + system tokens (`bg-background`,
  `text-muted-foreground`, `var(--shadow-card)`, …). Never a `--s02-*`
  primitive, never raw hex, never Tailwind palette utilities
  (`bg-neutral-500`), never `dark:` variants. If a color must differ
  between themes, it is a token in `system02.css` — components never
  branch on theme.
- **No bold body text.** `font-normal` for body/labels, `font-medium`
  only via `font-dotmatrix` data text, `font-semibold` only for display
  and section headings. `font-bold` is forbidden. Data (IDs, timestamps,
  counters) uses `font-dotmatrix` (OpenMono); labels use `text-micro`.
- **Borderless, matte, opaque.** No visible borders (hairlines
  `border-border/30` only where a divider is semantically required), no
  `backdrop-blur`, no glassmorphism, no shadows for depth — brightness
  variation creates depth. Backdrops: `bg-overlay`. Modals:
  `bg-card shadow-[var(--shadow-modal)]`.
- **One accent, one gradient.** `--brand` teal is a spice (live/agentic
  badges at `/10` tint max), never button fills or large surfaces. The
  aurora wash is the only gradient and never touches buttons/cards.
- **Eased tweens only.** `motion/react` transitions are
  `type: "tween"` with the `src/lib/motion.ts` presets
  (`easeSnappy`/`easeSmooth`/`easeExit`/`easeSpring`-curve). Springs,
  bounce, and layout animation loops are forbidden. `prefers-reduced-
  motion` must keep working — the global CSS block and
  `MotionConfig reducedMotion="user"` own that; never fight them.
- **`data-slot` on roots.** Every component root carries
  `data-slot="<slug>"` (e.g. `data-slot="button"`), with sub-elements
  using suffixed slots where the pattern exists. Slots are the stable
  styling/test hook — class names may change, slots may not.
- **Phosphor icons, weight light.** Icons come from
  `@phosphor-icons/react` directly or via the `@/lib/icons` wrappers;
  always `weight="light"` (the wrappers also accept the legacy
  `strokeWidth` prop and ignore it, for call-site compatibility).
- **Focus rings stay.** `focus-visible:ring-3 focus-visible:ring-ring/50`
  on every interactive element. Icon-only controls need `aria-label`;
  state is never conveyed by color alone.

## Dependency rules

- **Domain components may compose primitives; primitives never import
  domain components.** A Core/Forms/Navigation/Overlay/Data-display
  file must not import from `agent-*`, `conversation`, `*-composer`,
  `prompt-*`, or any other domain file. If a primitive needs domain
  behavior, the composition belongs in the domain component.
- Cross-component imports go through the canonical specifier
  `@/components/ui/<slug>` (the registry builder infers
  `registryDependencies` from exactly this prefix — see
  `scripts/build-registry.mjs`).
- Foundations are imported from `@/lib/utils`, `@/lib/icons`,
  `@/lib/motion`, `@/lib/theme`. These four are also registry base
  items, so copy-in consumers get them automatically.
- No component imports from `src/showcase` or `src/docs`. Those layers
  consume the library, never the reverse.
- New npm dependencies must be added to the inference map in
  `scripts/build-registry.mjs` (`PACKAGE_DEPS`) in the same change, or
  registry consumers will miss them.

## How to add a component

1. **Component.** Create `src/components/ui/<slug>.tsx` following the
   invariants above. File name = slug = registry item name = demo name.
2. **Barrel.** Add `export * from "@/components/ui/<slug>"` to
   `src/lib/index.ts` inside its category group (alphabetical within
   the group), so the npm entry point exposes it.
3. **Catalog.** Add the slug to `src/docs/catalog.ts` with title,
   one-line description, and its `Category`. This is the source of
   truth for grouping; the barrel banner and MDX guides follow it.
4. **Demo.** Add `src/docs/demos/<slug>.tsx` with a default-exported
   demo component importing from `@/components/ui/<slug>`, and register
   it in the showcase (`src/App.tsx` — follow the existing section
   pattern). The demo drives the generated MDX Usage snippet.
5. **Docs data (as needed).** Curated API/a11y/keyboard rows live in
   `src/docs/componentDocsData.ts`; without an entry the MDX guide
   falls back to generic per-category tables.
6. **Verify & publish.**
   ```bash
   npm run check      # typecheck + lint + test (vitest)
   npm run build      # showcase build
   npm run build:lib  # library build → dist/, confirm dist/index.css
   npm run registry   # registry.json + public/r/*.json + llms.txt + MDX
   ```

## Testing strategy

- `npm test` runs vitest (`tests/smoke.test.tsx`,
  `tests/interactions.test.tsx`, `tests/zz-six-smoke.test.tsx`) with
  Testing Library + jest-dom under jsdom. Smoke tests assert every
  catalogued component renders; interaction tests cover keyboard/pointer
  behavior on interactive primitives.
- `npm run check` = `typecheck && lint && test` and is the CI gate
  (`.github/workflows/ci.yml` runs `npm ci`, `npm run check`,
  `npm run build`, `npm run build:lib`, `npm run registry`).
- Practical rules: new interactive components should get an interaction
  test; every component must pass the render smoke test via its demo.
  Visual regression is manual (showcase + TokenPlayground) — there is
  no screenshot harness yet.
- Before declaring any change done: typecheck and lint at 0 errors, and
  for component work `build:lib` green with the new utilities present
  in `dist/index.css`.

## Registry & llms generation

`npm run registry` chains four steps — do not run them out of order:

```
ui/*.tsx ──build-registry.mjs──▶ registry.json ──shadcn build──▶ public/r/*.json
                                        │                              │
                                        └──build-llms.mjs──▶ public/llms.txt
                                                    └──build-mdx-docs.mjs──▶ src/docs/mdx/*.mdx
```

- `scripts/build-registry.mjs` scans `src/components/ui/*.tsx`, infers
  npm deps (`PACKAGE_DEPS`) and registry deps (`@/lib/*`,
  `@/hooks/use-mobile`, `@/components/ui/*`) from import specifiers,
  and prepends the six base items (`utils`, `icons`, `theme`,
  `motion`, `use-mobile`, `system02`). **File paths in registry.json
  are `src/components/ui/<file>`** — see the roadmap caveat below.
- `shadcn build` validates `registry.json` against
  `components.json` (style `base-nova`, aliases in that file) and emits
  one JSON per item into `public/r/`. Consumers add
  `"@kumi": "https://aethlon.github.io/Kumi-UI/r/{name}.json"` and run
  `npx shadcn@latest add @kumi/<slug>`.
- `scripts/build-llms.mjs` renders `public/llms.txt` from
  `registry.json` (llmstxt.org convention) so AI tools can discover
  every component with install commands and dependency lists.

## Docs generation

`scripts/build-mdx-docs.mjs` (`npm run docs:mdx`, also the last step of
`npm run registry`) builds one MDX guide per catalogued slug into
`src/docs/mdx/` from three sources: `catalog.ts` (title/description/
category), `componentDocsData.ts` (curated API/a11y/motion/keyboard
tables, plus generic per-category fallbacks), and `demos/<slug>.tsx`
(the Usage snippet — the demo's component import is rewritten to the
canonical `@/components/ui/<slug>` path).

- Guides over 1200 characters are treated as hand-written and are
  never overwritten (e.g. `button.mdx` survives regrouping).
- Catalog entries without a demo are skipped and reported; demos
  without a catalog entry get a supplemental guide with an inferred
  category (see `SUPPLEMENTAL_CATEGORIES` / `inferCategory` in the
  script) so a mid-write component never misses the Docs nav. When you
  finish a component, promote its supplemental entry into `catalog.ts`
  and delete the inference entry if one was added.

## File structure roadmap (deferred)

Today all 286 components live flat in `src/components/ui/`. The flat
layout is deliberate for now — grouping is expressed by **category**
(catalog, barrel banners, docs nav), not by folder. The end-state
proposal, when the costs below are worth paying:

```
src/components/ui/
  core/  forms/  navigation/  overlays/  data-display/
  conversation/  composer/  agents/  developer/
  intelligence/  generative/
```

**Migration plan** (single dedicated change, not drive-by edits):

1. Update `scripts/build-registry.mjs`: recursive scan of category
   subfolders; emit registry `files[].path` as
   `src/components/ui/<category>/<file>.tsx` while keeping item
   `name` = slug unchanged.
2. Update `components.json` alias if needed and every
   `@/components/ui/<slug>` import specifier across `src/` (showcase,
   demos, cross-component imports) — or keep the flat specifier working
   via path aliases if the toolchain allows.
3. Move files category by category (catalog `Category` is the
   authority), re-running `npm run check && npm run build &&
   npm run build:lib && npm run registry` after each move; diff
   `registry.json` to confirm only `files[].path` changed.
4. Regenerate MDX docs (`npm run docs:mdx`) and confirm no guide was
   orphaned.

**Why deferred:**

- **Registry file paths are public contract.** `registry.json` /
  `public/r/*.json` embed `src/components/ui/<file>` paths, and
  consumers' `shadcn add` writes files to those paths. Moving files
  changes where installs land — a breaking change for existing
  consumers' project layouts, even though item names stay stable.
- **Import churn.** The canonical `@/components/ui/<slug>` specifier is
  rewritten into generated MDX snippets and used across demos,
  showcase, and 286 cross-imports. A folder move touches all of them
  for zero user-visible benefit.
- **No current pain that folders would fix.** Discovery already works
  via catalog categories, barrel groups, and the docs nav; the flat
  folder keeps registry generation a trivial `readdirSync`.

Revisit when the component count or contributor friction makes flat
navigation measurably painful — then do the migration above as one
reviewed change with a registry diff attached.
