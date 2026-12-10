# Agent Card Grid

Information cards in a grid: identity header with status pill, task body with an optional progress bar, and a model + dotmatrix footer.

## When to use

- Use it for run boards and dashboards where each agent's current work matters.
- Use `progress` when an agent reports a 0–100 completion.
- For visual showcase plates use `AgentGalleryGrid`; for bare fleet tiles use `AgentGrid`.

## Install

```tsx
import { AgentCardGrid } from "@kumi/ui/agent-card-grid"
```

## Usage

```tsx
<AgentCardGrid
  title="Runs"
  selectedId={selectedId}
  onOpen={(agent) => setSelectedId(agent.id)}
  agents={[
    { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing sources", meta: "RUN #A013F", progress: 72, status: "running" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agents` | `AgentCardGridItem[]` | — | `{ id, name, role?, task?, model?, meta?, progress?, status?, tone? }` per card |
| `title` | `string` | — | Header; count renders as dotmatrix metadata |
| `label` | `string` | `title` / `"Agents"` | Accessible grid label |
| `emptyLabel` | `string` | `"No agents yet"` | Empty-state message |
| `selectedId` | `string` | — | Selected card (accent well, `aria-current` on its Open button) |
| `onOpen` | `(agent) => void` | — | Adds an "Open" footer button per card |
| `progress` | `number` (per agent) | — | 0–100, clamped; renders the shared progress bar |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome or transparent cards |
| `children` | `ReactNode` | — | Custom grid content |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-card-grid`, `agent-card-grid-card`, `agent-card-grid-empty`.

## Accessibility

- Cards are `article`s labelled by agent name; progress bars carry an accessible `"<name> progress"` label.
- The only controls are the labelled "Open" buttons with visible focus rings.

## Do / don't

- Do clamp progress yourself — out-of-range values are clamped here as a safety net.
- Don't duplicate the status pill text in `task`; the pill already says it.

## Motion

- Cards enter with a staggered list reveal (capped under 300ms) and the selected card pops when selection moves.
- Status pills and task text re-pop on change; progress fills tween their width over ~450ms.
- Every control keeps an eased hover/press state and 44px touch height; the layout stays single-column at 390px.
