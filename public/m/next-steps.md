# Next steps

Numbered, completable steps with a cumulative progress readout — the tail end of a summary, brief, or report.

## When to use

- Use it to close a summary/brief with an ordered checklist.
- Use `ActionItemCard` for standalone owned tasks outside a sequence.
- Do not use it for a plan with running/blocked states — see `PlanSteps`.

## Install

```tsx
import { NextSteps } from "@kumi/ui/next-steps"
```

## Usage

```tsx
<NextSteps
  title="Next steps"
  steps={[
    { id: "owner", label: "Assign an owner", meta: "Mina · today" },
    { id: "note", label: "Draft the rollout note" },
  ]}
  onToggle={(step, completed, ids) => sync(step.id, completed, ids)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `NextStep[]` | - | `{ id, label, detail?, meta? }` in display order |
| `title` | `ReactNode` | `"Next steps"` | Panel heading |
| `subtitle` | `ReactNode` | - | Secondary line under the heading |
| `emptyLabel` | `ReactNode` | `"No next steps yet."` | Empty-state copy |
| `completedIds` / `defaultCompletedIds` | `string[]` | `[]` | Controlled / initial completion |
| `showProgress` | `boolean` | `true` | Cumulative progress bar |
| `onToggle` | `(step, completed, ids) => void` | - | Fired on every toggle |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |

Slots: `next-steps`, `next-steps-item` (`data-completed`).

## Accessibility

- Step checkboxes are labelled `Mark step complete: <label>`; the `N of M done` count is `aria-live`.
- The progress bar carries an accessible label with the same counts.
- Wraps at 390px.

## Do / don't

- Do keep steps verb-first and completable in one sitting each.
- Don't hide required steps behind `showProgress={false}` alone — the count is the point.
