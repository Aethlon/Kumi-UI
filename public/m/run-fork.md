# Run fork

Fork action for a run, with a named new branch and an honest forking state.

## Installation

```bash
npx shadcn@latest add @kumi/run-fork
```

## API

- `sourceLabel`, `sourceBranch`, `sourceCheckpoint` — shown as telemetry describing what is being forked.
- `defaultBranchName` / `branchName` — uncontrolled or controlled name for the new branch.
- `status` / `defaultStatus` — `idle` / `forking` / `forked`; uncontrolled by default, settling to `forked` after the fork completes.
- `disabled` — disables the input and action.
- `onFork(name)` fires when forking starts; `onForked(name)` when it completes.
- `title`, `description`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome. Motion is limited to short eased colour/opacity transitions (`--ease-snappy`); there is no auto-playing animation to disable, and the global reduced-motion rules collapse what remains.

## When to use

- Fork action for a run, with a named new branch and an honest forking state.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
