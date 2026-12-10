# Approval request card

A full approval request — who asked, when, and with what command — composing the shipped ApprovalCard for the decision itself.

## Installation

```bash
npx shadcn@latest add @kumi/approval-request-card
```

## API

- `title` — required. The decision being asked for (shown by the composed ApprovalCard).
- `description`, `command`, `risk` (`low` / `medium` / `high`) — passed through to ApprovalCard.
- `requester` — required name shown with an avatar; `requesterRole`, `requestedAt`, `agent`, `expiresLabel` add context.
- `onApprove` / `onDeny` / `onUndo` — decision callbacks from the composed ApprovalCard.
- `density`, `className`. This component composes `../approval-card/approval-card` rather than duplicating approve/deny logic.

## Accessibility

Interactive rows and actions are real buttons with visible text labels and the standard `focus-visible:ring-3 focus-visible:ring-ring/50` ring, so the full flow is keyboard reachable without a custom key handler. Status is always written out in text (never colour-only) and times and IDs use `font-dotmatrix`. A status line uses `aria-live="polite"` where the component reports an outcome.

## Motion

- The expiry badge pops in with a breathing amber dot (time pressure), and the requester avatar keeps a hairline ring.
- The surface border tweens to emerald when the composed ApprovalCard resolves approved and rose when denied (`has-[[data-state=…]]`, 300 ms `--ease-smooth`).
- The nested decision morphs with ApprovalCard's own layout animation, collapsed under reduced motion.
- Risk is passed through to ApprovalCard's colored dot beside the printed level.

## When to use

- A full approval request — who asked, when, and with what command — composing the shipped ApprovalCard for the decision itself.
- Inside dense run surfaces where the decision or state must be visible at 390px without horizontal scrolling.

## When not to use

- Do not use it to replace a real confirmation dialog for destructive, account-level actions.
- Do not nest it inside another card with heavier chrome; keep one hairline surface per unit of meaning.
