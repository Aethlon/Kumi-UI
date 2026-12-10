# Approval flow

The stages a request passes through — requested, checked, approved, executing — with each stage's state.

## Installation

```bash
npx shadcn@latest add @kumi/approval-flow
```

## API

- `steps` — required. Each step: `id`, `label`, optional `description`, `state` (`done` / `current` / `upcoming` / `blocked` / `failed`), `time`.
- `onAdvance` — when supplied, shows the advance action (disabled once no step is current).
- `advanceLabel`, `title`, `subtitle`, `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome.

## Motion

- Step glyphs and connectors tween their color over 200–300 ms; each state change re-pops the glyph (`s02-check-pop`) while the current clock breathes.
- The percent readout re-pops on change and the progress fill tweens.
- State is always printed (`DONE` / `CURRENT` / …) and the glyph hues are emerald done, brand current, amber blocked, rose failed, muted upcoming.
- The list enters with one stagger; `prefers-reduced-motion` collapses everything to the end state.

## When to use

- The stages a request passes through — requested, checked, approved, executing — with each stage's state.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
