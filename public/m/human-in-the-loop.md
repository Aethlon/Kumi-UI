# Human in the loop

The panel of tasks waiting on a person — questions, confirmations and blockers — with an action per task.

## Installation

```bash
npx shadcn@latest add @kumi/human-in-the-loop
```

## API

- `tasks` — required. Each: `id`, `title`, optional `detail`, `agent`, `priority` (`low` / `normal` / `high` / `urgent`), `requestedAt`. Empty renders the caught-up state.
- `onApproveTask(id)` / `onDenyTask(id)` / `onEscalateTask(id)` — when supplied, each task shows that action; `approveLabel` customises the approve text.
- `title`, `subtitle`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome.

## Motion

- Rows cascade in with `s02-list-in` (stagger capped at ~300ms); the waiting count and caught-up state replay a short pop on change.
- A resolved task stays mounted for one `s02-pop-out` exit tween before unmount (presence state), then the list settles; reduced motion skips the presence window and removes it immediately.
- Actions keep 44px targets on touch (`min-h-11`) and compress to compact heights from `sm:` up; all motion collapses under `prefers-reduced-motion`.

## When to use

- The panel of tasks waiting on a person — questions, confirmations and blockers — with an action per task.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
