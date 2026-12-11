# Approve Bar

Approval status bar that rolls reviewer states up against the required approval count, with an avatar group and per-reviewer state labels.

## When to use

- Use it in the PR sidebar to answer "how many approvals are still needed?" at a glance.
- Do not use it to submit a verdict (use Code Review Bar) or to show one reviewer (use Review Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Approvals"` | Card title |
| `approvers` | `{ name: string; initials?: string; status: "approved" \| "pending" \| "changes-requested" }[]` | — | Reviewer states |
| `requiredApprovals` | `number` | reviewer count | Approvals needed to pass |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the bar can sit inside another surface.
- `size` adjusts density only; meter semantics are identical at every size.

## Accessibility

- The bar exposes `role="meter"` with a valuetext stating approvals against the requirement and any change requests.
- The avatar group's label spells out every reviewer's name and state; each label is also printed as text beside the group.
- The footer restates the outcome ("Required approvals met", "1 more approval needed", "1 reviewer requested changes") — colour is never the only signal.
- Counts use `font-dotmatrix` with tabular numbers; width transitions collapse under `prefers-reduced-motion`.

## Motion & touch

- The approval fill tweens `width` 500ms `--ease-smooth`; emerald/rose live on the fill, avatar rings and printed status words together, and the summary line is a polite live region.
- Avatars and labels wrap inside the card at 390px; the component carries no hover-only affordance.
- The example autoplays a calm 2.6s cycle of reviewers approving, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do pass `requiredApprovals` when the branch rules differ from the reviewer count.
- Don't treat "met" as mergeable by itself; checks and conflicts still gate the merge (see Merge Controls).
