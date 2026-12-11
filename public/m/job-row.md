# Job Row

The compact form of a job summary for lists: status icon, name, dotmatrix id, status badge, duration, and an icon-only retry button on failed/cancelled rows.

## When to use

- Use it for rows in a jobs queue or recent-runs list.
- Do not use it when progress detail matters — use `JobCard` there.

## Install

```tsx
import { JobRow } from "@kumi/ui/job-row"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Visible job name (truncates) |
| jobId | string | — | Dotmatrix id under the name |
| status | running \| success \| failed \| queued \| cancelled | queued | Icon + badge state |
| duration | string | — | Dotmatrix duration, right aligned |
| onRetry | fn | — | Shows the retry icon button on failed/cancelled rows |
| onSelect | fn | — | Fires when the row itself is clicked |

## Accessibility

- Status is icon + word (badge, plus visually-hidden text when the badge hides on narrow screens), never colour alone.
- Retry is a labelled icon button (`Retry {name}`) with the visible focus ring; it stops propagation so selecting the row stays separate.
- The running spinner stops under `prefers-reduced-motion`; name/id truncate instead of overflowing at 390px.

## Motion

- Status icon and badge pop on every status change; the row is keyboard-activatable (Enter/Space) when onSelect is set and tints on hover/focus/active. The example cycles queued/running/success every 2.6s until touched.


## Do / Don't

- Do give every row a stable `jobId` — it is the scannable identity in a list.
- Don't put destructive actions on the row; retry only, and confirm anything irreversible in the card/detail.
