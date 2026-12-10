# Approval chain

A sequential chain of approvers with avatars and per-person state, advancing as each approves.

## Installation

```bash
npx shadcn@latest add @kumi/approval-chain
```

## API

- `approvers` — required, in order. Each: `id`, `name`, optional `role`, `state` (`approved` / `waiting` / `pending` / `denied` / `skipped`), `time`, `note`. The first `waiting` approver is current.
- `onApprove(id)` / `onDeny(id)` — when supplied, shows actions for the current approver only.
- `title`, `subtitle`, `density`, `className`. Foundational `Avatar`, `Badge`, `Button` and `Progress` are reused via relative imports.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome.

## Motion

- The approved count re-pops on every change and the progress fill tweens over `--duration-layout` with `--ease-smooth`.
- Rows keep a 200 ms `--ease-snappy` hover/current transition; the waiting row's avatar gains a brand ring and its dot breathes (live state only).
- State badges carry a colored dot - emerald approved, amber waiting, sky pending, rose denied - beside the printed state word.
- The list enters with one stagger (`s02-list-in`, ≤ 300 ms); `prefers-reduced-motion` collapses every entrance to its end state.

## When to use

- A sequential chain of approvers with avatars and per-person state, advancing as each approves.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
