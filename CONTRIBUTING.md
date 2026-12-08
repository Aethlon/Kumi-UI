# Contributing to Kumi Components

Thank you for considering a contribution. Bug reports, fixes, new components,
documentation improvements, and design feedback are all welcome. This guide
covers the setup and conventions needed to get a change merged smoothly.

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
| `npm run registry`   | Regenerate the shadcn registry and `llms.txt`                       |
| `npm run check`      | Run typecheck and lint together                                     |

`typecheck`, `lint`, and `build:lib` must pass (0 errors) for any change.

## Design rules (summary)

[DESIGN-GUIDE.md](./DESIGN-GUIDE.md) is the canonical design reference. The
short version:

- **Tokens only.** Consume semantic and system tokens from
  `src/styles/system02.css`; never hardcode hex values, primitive tokens, or
  Tailwind palette utilities (`bg-neutral-*`, `text-zinc-*`), and never use
  `dark:` variants. If a color needs to differ by theme, it is a token.
- **Typography.** No `font-bold`, ever. Body and labels are `font-normal`;
  only display/section headings are `font-semibold`. Data (IDs, timestamps,
  counters) uses `font-dotmatrix` (OpenMono); labels use `text-micro`.
- **Surfaces.** Borderless and matte: no glassmorphism, no `backdrop-blur`,
  no colored surfaces. Separation comes from spacing and brightness.
- **Motion.** Eased tweens only (`--ease-snappy`, `--ease-smooth`,
  `--ease-spring`, `--ease-exit`). No spring physics, no bounce.
- **Icons.** Hugeicons only (via `@/lib/icons`, or
  `HugeiconsIcon` directly), always `strokeWidth={1.2}`.

Read DESIGN-GUIDE.md before styling anything new; when in doubt, the guide
wins.

## Adding a component

1. Implement the component in `src/components/ui/`, styled to Kumi
   (tokens only, rules above).
2. Export it from the barrel file, `src/lib/index.ts`.
3. Add a demo at `src/docs/demos/<slug>.tsx`.
4. Add a catalog entry in `src/docs/catalog.ts`.
5. Run `npm run registry` to regenerate the shadcn registry and `llms.txt`.
6. Confirm `npm run typecheck`, `npm run lint`, and `npm run build:lib` all
   pass, and that `dist/index.css` contains any new classes.

## Pull requests

- Use conventional-ish titles: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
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
