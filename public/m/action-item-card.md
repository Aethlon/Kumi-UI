# Action item card

A single task with a completion checkbox, owner, due label, and priority badge.

## When to use

- Use it for one owned task that someone checks off.
- Use `NextSteps` for an ordered sequence with a shared progress readout.
- Use `RecommendationList` when the items are proposals, not assignments.

## Install

```tsx
import { ActionItemCard } from "@kumi/ui/action-item-card"
```

## Usage

```tsx
<ActionItemCard
  title="Send the Q3 recap to finance"
  description="Include the churn table."
  owner="Mina Rao"
  due="Thu · 17:00"
  priority="high"
  onCheckedChange={(checked) => syncTask(checked)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Task title |
| `description` | `ReactNode` | - | Supporting detail |
| `owner` | `ReactNode` | - | Owner label with a User icon |
| `due` | `ReactNode` | - | Due label in dotmatrix with a calendar icon |
| `priority` | `"low" \| "normal" \| "high" \| "urgent"` | `"normal"` | Priority Badge |
| `checked` / `defaultChecked` | `boolean` | `false` | Controlled / initial completed state |
| `disabled` | `boolean` | `false` | Disables the checkbox |
| `onCheckedChange` | `(checked: boolean) => void` | - | Fired with the next completed state |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |

Slot: `action-item-card` with `data-checked` and `data-priority`.

## Accessibility

- The checkbox is labelled `Mark complete: <title>`; a visually-hidden status announces Completed / Not completed.
- Completed titles use a line-through plus reduced opacity — never color alone.
- Checking a task tweens the card fade (`--ease-snappy`, 200ms) and stages the Done badge in; everything collapses to the end state under `prefers-reduced-motion`.
- Wraps at 390px.

## Do / don't

- Do keep `owner` and `due` short; detail goes in `description`.
- Don't nest action item cards inside other cards — use `variant="plain"` rows instead.
