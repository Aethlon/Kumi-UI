# Approval history

A filterable log of past approval decisions — who decided, when, and what happened next.

## Installation

```bash
npx shadcn@latest add @kumi/approval-history
```

## API

- `decisions` — required, newest first. Each: `id`, `title`, `decision` (`approved` / `denied` / `expired` / `pending`), `actor`, optional `role`, `time`, `detail`.
- `onSelect(decision)` — when supplied, rows become buttons reporting the decision.
- Filtering by decision kind is built in; `title`, `subtitle`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome.

## Motion

- Changing the filter re-enters the list with a staggered entrance (`s02-list-in`, keyed by filter) instead of snapping rows.
- Decision icons pop on mount (`s02-check-pop`) and carry emerald approved, rose denied, amber pending, muted expired - always beside the printed badge.
- Filter chips tween background/color/scale over 200 ms with `--ease-snappy`, keep 44px touch targets, and the empty state pops in.
- `prefers-reduced-motion` collapses every entrance to its end state.

## When to use

- A filterable log of past approval decisions — who decided, when, and what happened next.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
