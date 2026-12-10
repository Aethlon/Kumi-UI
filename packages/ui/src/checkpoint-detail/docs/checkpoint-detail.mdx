# Checkpoint detail

One checkpoint in full — identity, step, branch and author — with a restore action.

## Installation

```bash
npx shadcn@latest add @kumi/checkpoint-detail
```

## API

- `checkpoint` — the snapshot to inspect (`id`, `label`, `time`, optional `step`, `branch`, `author`, `authorRole`, `note`, `filesChanged`, `tokens`, `status`), or `null` for the empty state.
- `restoring` — controlled restoring flag; uncontrolled it runs briefly on Restore.
- `onRestore(id)` — fires when Restore is pressed.
- `title`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome. Motion is limited to short eased colour/opacity transitions (`--ease-snappy`); there is no auto-playing animation to disable, and the global reduced-motion rules collapse what remains.

## Motion

- The restore flow tweens: spinner while restoring, a popping check on success, and an emerald badge tone when restored (`200ms`, `--ease-snappy`).
- The restore action keeps a 44px touch target on phones and the state line updates in a polite live region.
- The example alternates checkpoints every 2.8s, pauses on hover/focus, hands over on the first click, and never loops under `prefers-reduced-motion`.

## When to use

- One checkpoint in full — identity, step, branch and author — with a restore action.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
