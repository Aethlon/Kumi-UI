# Checkpoint list

Selectable run checkpoints with kind, step, time and a restore action for the selected point.

## Installation

```bash
npx shadcn@latest add @kumi/checkpoint-list
```

## API

- `checkpoints` — required. Each item: `id`, `label`, `time`, optional `step`, `note`, `kind` (`auto` / `manual` / `milestone`).
- `selectedId` / `defaultSelectedId` — controlled or initial selection; defaults to the last checkpoint.
- `onSelect(id)` — fires when a checkpoint is selected.
- `onRestore(id)` — fires from the Restore action for the selected checkpoint.
- `emptyLabel`, `title`, `subtitle`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome. Motion is limited to short eased colour/opacity transitions (`--ease-snappy`); there is no auto-playing animation to disable, and the global reduced-motion rules collapse what remains.

## Motion

- Selection tweens the row background and pops the timeline dot (`--brand` for the active point); kind badges carry their hue (`--brand` milestone, `--rx-sky` auto, `--rx-violet` manual).
- Rows cascade in at 40ms intervals and long lists scroll inside the panel with `overscroll-contain`.
- The example walks the selection every 2.6s, pauses on hover/focus, hands over on the first select or restore, and never loops under `prefers-reduced-motion`.

## When to use

- Selectable run checkpoints with kind, step, time and a restore action for the selected point.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
