# Contributing to Kumi Components

Thank you for considering a contribution to **Kumi UI** (`https://github.com/Aethlon/Kumi-UI`, MIT License). Bug reports, motion & UI enhancements, accessibility fixes, and documentation refinements are warmly welcomed. We prioritize **improving existing components — smoother tween curves, sharper visuals, Base UI polish, and accessibility** — over adding unused standalone components. To request a feature improvement or a new component, open a GitHub Issue and we will notify you when it goes live.

## Prerequisites

- **Node.js 22 or later** and the bundled **npm**. This repository is
  npm-managed: use `npm install`, not `bun install`. The repo depends on its
  own published package (`@kumi/ui`) via a local `file:` tarball,
  which npm resolves correctly but Bun cannot reliably resolve on a fresh
  lockfile (and Bun's cache can serve stale tarball contents after repacks).
- Git.

## Setup

```bash
npm install
npm run dev
```

The dev server starts the showcase/docs viewer locally. Make your changes,
then verify them with the commands below before opening a pull request.

## Commands

| Command              | What it does                                                        |
| -------------------- | ------------------------------------------------------------------- |
| `npm run dev`        | Start the showcase / docs viewer (Vite)                             |
| `npm run build`      | Typecheck and build the showcase app                                |
| `npm run build:lib`  | Build the library to `dist/` (`index.js`, `index.css`, types)       |
| `npm run typecheck`  | Run `tsc -b` across the workspace configs                           |
| `npm run lint`       | Run `oxlint`                                                        |
| `npm test`           | Unit suites + the architecture guard                                |
| `npm run registry`   | Regenerate the shadcn registry, `llms.txt` and MDX                 |
| `npm run check`      | Run typecheck, lint and tests together                              |

`typecheck`, `lint`, `npm test` and `build:lib` must pass (0 errors) for any change.

## Repository layout

The repository — see
[architecture/overview.md](./architecture/overview.md) for the contract
(dependency ladder: `tokens → utils → hooks → icons → ui → blocks → apps`;
lower layers never import upward; production packages never import from
`apps/`):

```
apps/
  docs/            public documentation site
  playground/      internal sandbox / visual QA (never shipped)
packages/
  tokens/          design tokens (CSS primitives → semantics → themes)
  utils/           framework-free helpers (cn() and peers)
  hooks/           React hooks with no UI of their own
  icons/           Phosphor wrappers (16px default, weight light)
  ui/              one flat folder per component (298)
  blocks/          sections composed from ui only
  registry/        typed registry metadata contracts
tooling/scripts/   registry, llms, mdx, agent artifacts, scaffold, boundaries
tests/             architecture guard + unit/integration suites
architecture/      the monorepo contract (8 documents)
```

**Where a new component goes:** `packages/ui/src/<slug>/` — atomic/accessible
primitives — following the folder contract in
[architecture/component-standard.md](./architecture/component-standard.md)
(`<slug>.tsx`, `<slug>.variants.ts`, `<slug>.types.ts`, `<slug>.test.tsx`,
`registry.json`, `index.ts`, `examples/*.tsx`, `docs/<slug>.mdx`). A
product-shaped section composed from `ui` components goes in
`packages/blocks/<slug>/` instead (see `packages/blocks/AGENTS.md`); new
values go in `packages/tokens/`, new helpers in `packages/utils/`, new
hooks in `packages/hooks/`, new icons in `packages/icons/` — never in
`apps/`.

## Design rules (summary)

[DESIGN-GUIDE.md](./DESIGN-GUIDE.md) is the canonical design reference. The
short version:

- **Tokens only.** Consume semantic and system tokens from
  `packages/tokens/src` (`--background`, `--card`, `--brand`, `--rx-*`,
  `--radius: 0.5rem`); never hardcode hex values, primitive tokens, or
  Tailwind palette utilities (`bg-neutral-*`, `text-zinc-*`), and never use
  `dark:` variants. If a color needs to differ by theme, it is a token.
- **Typography.** No `font-bold`, ever. Body and labels are `font-normal`;
  only display/section headings are `font-semibold`. Data (IDs, timestamps,
  counters) uses `font-dotmatrix` (OpenMono); labels use `text-micro`.
- **Surfaces & Signals.** Obsidian-matte base (`dark` default) with flat
  `border-border/35` hairline framing, zero glassmorphism/backdrop blur, and
  zero stacked drop-shadow mud. Use `--brand` and `--rx-*` intentionally for
  live runs, approvals, errors, graph connectors, citations, and loaders.
- **Motion & Looping.** Eased tweens only (`--ease-snappy`, `--ease-smooth`,
  `--ease-spring` curve, `--ease-exit`) — zero spring physics. Kinetic demos
  should loop cleanly while honoring `prefers-reduced-motion`, without manual
  `Replay` button clutter.
- **Icons.** Phosphor only (`@phosphor-icons/react`), through `@kumi/icons`:
  16px default, `weight="light"`, `currentColor`.
- **Base UI fidelity.** Menu & select items (`SelectItem`, `DropdownMenuItem`)
  must highlight via `data-highlighted:` + `:hover` (not `data-active:`).

Read DESIGN-GUIDE.md before styling anything new; when in doubt, the guide
wins.

## Adding a component

1. Scaffold the folder contract and regenerate the package entry:

   ```bash
   node tooling/scripts/scaffold-component.mjs <slug> --category core
   ```

   Categories: `core`, `forms`, `navigation`, `overlays`, `data-display`,
   `conversation`, `composer`, `agents`, `developer`, `intelligence`,
   `generative`. Do not hand-edit `packages/ui/src/index.ts`.
2. Fill in `packages/ui/src/<slug>/<slug>.tsx` (tokens only, rules above),
   move variant strings into `<slug>.variants.ts` (cva), declare props in
   `<slug>.types.ts`.
3. Keep a co-located `<slug>.test.tsx`: render, variants, interaction and a
   keyboard check where applicable.
4. Maintain `registry.json` — `name` must equal the folder slug, `type` is
   `registry:ui`, and every `capabilities` flag is true only with evidence.
5. Add examples under `examples/` (default plus one edge case) and fill
   `docs/<slug>.mdx`.
6. Add the catalog entry in `apps/docs/src/catalog.ts`.
7. `npm run registry`, then `npm test` (includes
   `tests/architecture.test.tsx`), `npm run typecheck`, `npm run lint` and
   `npm run build:lib` — all must pass.

## Pull requests

- Use conventional-ish titles: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
- Maintain `AGENTS.md` and `DESIGN-GUIDE.md` compliance across tokens, motion,
  and stage layout (`DemoFrame` Customize controls live below the dotted canvas).
- Keep diffs focused — one concern per pull request, no drive-by reformatting.
- Include screenshots or a short screen recording for any UI change.
- Describe what changed and why, and link related issues.
- Make sure the checklist in the pull request template passes before
  requesting review.

## Code style

- Comments must be concise and explain **why**, not what the code already
  says. Delete comments that only restate the code.
- Follow the existing patterns in the surrounding file (naming, structure,
  token usage) rather than introducing new conventions.
- Let Prettier/oxlint formatting stand; run `npm run lint` before submitting.

## Reporting bugs

Please use the [bug report template](./.github/ISSUE_TEMPLATE/bug_report.md)
when opening an issue. Include the component name, package version,
reproduction steps, and screenshots or a recording if the issue is visual.
For feature requests, use the
[feature request template](./.github/ISSUE_TEMPLATE/feature_request.md).

By participating, you agree to abide by the
[Code of Conduct](./CODE_OF_CONDUCT.md).
