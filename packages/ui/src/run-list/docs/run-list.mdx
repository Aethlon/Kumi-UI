# Run list

Selectable run rows with shared status, start time, duration and token meta — optionally filterable by status.

## Installation

```bash
npx shadcn@latest add @kumi/run-list
```

## Usage

```tsx
import { RunList } from "@kumi/ui/run-list"

export default function Demo() {
  return (
    <RunList
      filterable
      runs={[
        { id: "r4821", title: "Theme toggles wiring", status: "running", startedAt: "08:42", duration: "03:12", tokens: 18420 },
      ]}
      onSelect={(run) => openRun(run.id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `runs` | `RunListItem[]` | — | Rows with `status`, `startedAt`, `duration`, `tokens`, `meta` |
| `selectedId` / `defaultSelectedId` | `string` | first run | Controlled or initial selection |
| `onSelect` | `(run) => void` | — | Fired when a row is clicked |
| `filterable` | `boolean` | `false` | Shows All/Running/Done/Failed chips |
| `title` / `subtitle` | `string` | `"Runs"` / — | Header copy; count is always shown |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |

## Accessibility

- Rows are native buttons with `aria-current` on the selection; Tab + Enter/Space work throughout.
- Status is dot-plus-text from `worker-status`, never colour alone; times and tokens are dotmatrix.
- Filter chips expose `aria-pressed`; transitions stop under `prefers-reduced-motion`.

## Motion

- Filter changes re-key the list so rows stagger in again (`s02-list-in`, ≤290ms); the run count pops on change.
- Selected rows tween their surface, and the trailing caret slides in (`opacity` + `translate-x`, 200ms).
- Filter chips carry a status-hue dot (sky running, emerald done, rose failed) beside the printed label, press feedback, and a 44px touch target on phones.

## When to use

- Run-history sidebars and pickers that feed a `run-detail` view.

## When not to use

- Tasks still waiting to run — use `task-queue-panel`.

## Related

- [`run-detail`](#/docs/run-detail) — Run detail
- [`run-header`](#/docs/run-header) — Run header
