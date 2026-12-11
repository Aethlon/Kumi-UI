# Generation history

Filterable chronological run log for generation jobs with status pills (`All`, `Done`, `Running`, `Failed`), dotmatrix timestamps, model/seed readouts, and selectable row restoration.

## Installation

```bash
npx shadcn@latest add @kumi/generation-history
```

## Usage

```tsx
import { GenerationHistory, DEFAULT_GENERATION_HISTORY_ITEMS } from "@kumi/ui/generation-history"

export default function Demo() {
  return (
    <GenerationHistory
      items={DEFAULT_GENERATION_HISTORY_ITEMS}
      defaultFilter="all"
      onSelect={(item) => console.log("Restore run:", item.id, item.seed)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GenerationHistoryItem[]` | `DEFAULT_GENERATION_HISTORY_ITEMS` | Historical generation entries (`id`, `prompt`, `timestamp`, `model?`, `seed?`, `status`) |
| `selectedId` | `string \| null` | — | Controlled active entry id |
| `defaultSelectedId` | `string \| null` | `null` | Initial selected entry id when uncontrolled |
| `onSelect` | `(item: GenerationHistoryItem) => void` | — | Fires with the selected entry to inspect or restore parameters |
| `filter` | `"all" \| "done" \| "running" \| "failed"` | — | Controlled status filter |
| `defaultFilter` | `"all" \| "done" \| "running" \| "failed"` | `"all"` | Initial status filter when uncontrolled |
| `onFilterChange` | `(filter: GenerationHistoryFilter) => void` | — | Fires when status filter chips change |
| `emptyLabel` | `string` | `"No matching runs"` | Shown when filtering yields zero items |
| `variant` | `"default" \| "quiet"` | `"default"` | Outer container card or borderless shell |
| `size` | `"sm" \| "md"` | `"md"` | Base text scale |
| `className` | `string` | — | Additional classes on root container |

## Accessibility

- Filter chips use `aria-pressed` semantics and full keyboard focus rings.
- Status states combine clear text labels (`Done`, `Running`, `Failed`) with semantic `--rx-*` indicators.

## Motion & examples

- Rows are at least 44px tall with a 120–150ms press tween; a running row's dot breathes calmly and collapses under reduced motion.
- Filtering re-staggers the visible rows once (≤300ms). The example cycles the selection every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Related

- `generation-grid` for visual gallery output of historical runs.
- `seed-control` for loading back the selected run's deterministic seed.
