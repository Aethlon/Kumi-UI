# Escalation card

An escalation notice with severity, run context and acknowledge / escalate actions.

## Installation

```bash
npx shadcn@latest add @kumi/escalation-card
```

## API

- `title` — required. What escalated.
- `detail` — supporting explanation.
- `severity` — `low` / `medium` / `high` / `critical` (default `medium`); drives the pill and icon tile colour and is always written out in text.
- `runId`, `agent`, `escalatedAt`, `assignee`, `reason` — telemetry shown under the notice.
- `onAcknowledge` / `onEscalate` / `onUndo` — action callbacks; the card collapses to a resolved line with Undo.
- `density`, `className`.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome. The pending and resolved regions tween height and opacity (`grid-template-rows` 0fr→1fr, `--ease-smooth`) while the inactive region is `inert`; the resolved marker pops. Severity keeps its `--rx-*` hue on the pill and icon tile with the severity word printed. The example autoplays a calm severity cycle every ~2.8s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## When to use

- An escalation notice with severity, run context and acknowledge / escalate actions.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
