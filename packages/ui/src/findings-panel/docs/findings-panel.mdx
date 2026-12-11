# Findings Panel

A **panel** of findings grouped by severity (critical, warning, info) with per-group counts, severity filter chips, collapsible groups, and per-finding acknowledgement. For one standalone finding use [`finding-card`](#/docs/finding-card).

## Installation

```bash
npx shadcn@latest add @kumi/findings-panel
```

## Usage

```tsx
import { FindingsPanel } from "@kumi/ui/findings-panel"

export function Example() {
  return (
    <FindingsPanel
      findings={[
        { id: "f1", title: "Webhooks failing", severity: "critical", time: "08:12" },
        { id: "f2", title: "Retries rose", severity: "warning", time: "08:42" },
      ]}
      onAcknowledge={(id, acknowledged) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Findings"` / — | Panel heading and subline. |
| `findings` | `FindingsPanelItem[]` | — | `{ id, title, description?, severity?, time?, source?, evidenceHref? }`. |
| `filter` / `defaultFilter` | `"all" \| severity` | `"all"` | Controlled or initial severity filter. |
| `onFilterChange` | (filter) => void | — | Fired on chip clicks. |
| `defaultAcknowledgedIds` | string[] | — | Initially acknowledged finding ids. |
| `onAcknowledge` | (id, acknowledged) => void | — | Fired on the per-finding check toggle. |
| `emptyLabel` / `filteredEmptyLabel` | string | see code | Empty states for no findings vs no matches. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |

Group order is always critical → warning → info; empty groups are omitted. The header badge shows open vs total counts as acknowledgement state changes.

## Accessibility

- Filter chips are `aria-pressed` toggle buttons in a labelled group.
- Group headings are buttons with `aria-expanded`; the chevron rotation is decorative.
- Acknowledge buttons carry a descriptive `aria-label` including the finding title.
- Severity is icon + text label, never colour alone.

## Motion

- Group bodies tween `grid-template-rows`/`opacity` 300ms `--ease-smooth`; chips and chevron tween `--ease-snappy`, reduced-motion safe (see Motion & touch).

## Motion & touch

- Filter chips and group headings keep 44px targets (`min-h-11`) with 150ms `--ease-snappy` tweens and `active:scale-[0.98]`; switching filters re-stages the list with `s02-list-in` (≤300ms stagger).
- Collapsing a group tweens `grid-template-rows`/`opacity` 300ms `--ease-smooth` (chevron rotates with it) and the collapsed body is `inert`/`aria-hidden`, so hidden findings leave the tab order and accessibility tree while the exit finishes.
- Severity hues sit on the group icon beside the printed group label and counts. The example autoplays a calm 2.6s cycle through the severity filters, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- Triage queues and run reports where severity grouping and counts matter.

## When not to use

- A single finding — use `finding-card`.
- Filtering by arbitrary tags — the chips here are severity-only by design.
