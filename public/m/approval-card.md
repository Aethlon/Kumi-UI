import { ApprovalCard } from "@kumi/ui/approval-card"

# ApprovalCard

ApprovalCard is the human-in-the-loop gate for an agent run: a pending request card naming the action, its risk, and often the exact command about to execute, with Approve and Deny actions. Once decided it collapses to a single resolved line with an Undo affordance, so the transcript keeps the receipt without keeping the pressure.

Use it whenever an agent is about to do something with side effects — deploying, writing files, spending, or contacting external systems. The card makes the decision explicit and reversible in the moment, then gets out of the way.

## Installation

```bash
npx shadcn@latest add @kumi/approval-card
```

## Usage

```tsx
import { ApprovalCard } from "@kumi/ui/approval-card"

<ApprovalCard
  title="Deploy to production?"
  description="RELAY-0420 will restart with the new configuration."
  command="kumi deploy --relay RELAY-0420 --env production"
  risk="high"
  onApprove={() => approveDeploy()}
  onDeny={() => denyDeploy()}
/>
```

<div className="mt-6 grid max-w-md gap-3">
  <ApprovalCard title="Deploy to production?" description="RELAY-0420 will restart with the new configuration." command="kumi deploy --relay RELAY-0420 --env production" risk="high" />
  <ApprovalCard title="Rewrite settings layout?" description="Atlas will consolidate the settings pages into one scroll." risk="low" />
</div>

## API

- `title` — required. The decision being asked for, shown as the card heading and repeated in the resolved line.
- `description` — optional supporting line explaining the consequence of approving.
- `command` — optional command shown verbatim in a data-face block, so the user approves the exact action.
- `risk` — one of `low`, `medium`, or `high`. Defaults to `medium`. Renders a risk badge; high reads rose, medium reads amber, low stays neutral.
- `onApprove` — fires when the user approves. The card then collapses to its approved state.
- `onDeny` — fires when the user denies. The card then collapses to its denied state.
- `onUndo` — fires when the user undoes a decision, returning the card to pending.
- `className` — additional classes merged onto the root element.
- `ApprovalState` and `Risk` — the exported state and risk union types.

## Accessibility

Approve and Deny are real Buttons with visible text labels and the standard focus ring — never icon-only, never colour-only. Risk is written out as `LOW RISK`, `MEDIUM RISK`, or `HIGH RISK`, so the badge survives greyscale and screen readers. After a decision the resolved line repeats the outcome and the title in plain text, and Undo is a labelled ghost button beside it. The card does not trap focus or raise a modal; place it inline where the user is already working, and pair repeated gates with ApprovalQueue.

## Motion

The morph between pending and resolved is a 0.25s layout animation with the smooth ease: the card fades and shifts 6px as its height settles, and the decision icon pops in with `s02-check-pop`. The resolved row is a polite live region, so the outcome is announced, not just drawn. `useReducedMotion` collapses the whole morph (no entrance, no exit delay) so the final state renders instantly when the user requests less motion. The decision should feel like a receipt being stamped, not an element being flung.

## When to use

- Irreversible or side-effecting agent actions: deploys, writes, deletes, sends, spends.
- Any command you can show verbatim in the `command` block for exact approval.
- Stacks of gates in one run, where ApprovalQueue manages ordering above individual cards.

## When not to use

- Harmless, reversible steps the user has already authorised — gating those trains people to click through.
- Account-level destructive confirms such as deleting a workspace — use AlertDialog for that contract.
- Long forms or multi-field decisions, which need a dialog or a page, not a card.
