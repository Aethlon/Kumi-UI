# Task Meta

Dotmatrix metadata grid for one task — id, assignee, due, priority, status, created — as a semantic definition list. Fields you omit are not rendered; extra label/value cells can be appended via `items`.

## Installation

```bash
npx shadcn@latest add @kumi/task-meta
```

## Usage

```tsx
import { TaskMeta } from "@kumi/ui/task-meta"

<TaskMeta taskId="T-1042" assignee="atlas" due="Fri 17:00" priority="high" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `taskId` | string | — | Telemetry record id, shown first |
| `assignee` | string | — | Owner name or agent id |
| `due` | string | — | Due label, e.g. `"Fri 17:00"` |
| `priority` | string | — | Priority word |
| `status` | string | — | Status word |
| `created` | string | — | Created timestamp label |
| `items` | `{ label, value }[]` | — | Extra cells appended after the structured fields |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome (use inside `task-detail`) |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare grid for embedding.

## Accessibility

- Uses real `dl`/`dt`/`dd` semantics, so the label–value pairing survives assistive tech and narrow screens (2 columns at 390px, 3 from `sm`).
- Values are dotmatrix type but remain selectable text — no information is icon-only.

## Motion

- Cells stage in on mount (`s02-list-in`, ≤290ms total).
- A changed value remounts its keyed reading, so it settles in with a 240ms eased tween instead of swapping silently; `prefers-reduced-motion` collapses it to the final text.

## When to use

- The metadata block of a task detail view, or a compact record summary anywhere.

## When not to use

- Editable fields — this is a read-only grid; pair it with form controls in the caller.
- A whole task (title, description, actions) — `task-detail`.
