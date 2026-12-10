# Run branch view

Branches of one agent run, with the current branch marked and a fork action per branch.

## Installation

```bash
npx shadcn@latest add @kumi/run-branch-view
```

## API

- `branches` — required. Each branch: `id`, `label`, optional `agent`, `status` (`current` / `running` / `done` / `paused` / `failed`), `head`, `updatedAt`, `detail`.
- `currentBranchId` — id shown with the CURRENT badge; defaults to the branch whose status is `current`.
- `selectedBranchId` / `defaultSelectedBranchId` — controlled or initial selection.
- `onSelectBranch(id)` — fires on row activation.
- `onForkBranch(id)` — when supplied, shows a fork icon per row plus a Fork branch action for the selected branch.
- `title`, `subtitle`, `density` (`comfortable` / `compact`), `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome. Motion is limited to short eased colour/opacity transitions (`--ease-snappy`); there is no auto-playing animation to disable, and the global reduced-motion rules collapse what remains.

## When to use

- Branches of one agent run, with the current branch marked and a fork action per branch.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.

## Motion

- Branch rows cascade in on mount (30ms stagger, capped at 300ms); the selected detail line reveals on every selection change.
- Selection highlights, status pills and the branch counter tween at 150–200ms with `--ease-snappy`; rows keep hover, focus and press states.
- Row and fork controls keep 44px touch targets on phones; reduced motion collapses every reveal to its end state.
