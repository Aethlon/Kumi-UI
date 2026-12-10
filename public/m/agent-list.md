# Agent List

A matte roster of agents: sigil, name with model telemetry, task line and a run-status pill in every row. Optionally selectable.

## When to use

- Use it for rosters, run queues and member drawers that need status at a glance.
- Pass `onSelect` + `selectedId` for a single-select roster.
- For one dense row use `AgentRow`; for tiles use `AgentGrid`.

## Install

```tsx
import { AgentList } from "@kumi/ui/agent-list"
```

## Usage

```tsx
<AgentList
  title="Agents"
  selectedId={selectedId}
  onSelect={(agent) => setSelectedId(agent.id)}
  agents={[
    { id: "atlas", name: "Atlas", model: "ATLAS-2", task: "Indexing sources", status: "running" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agents` | `AgentListItem[]` | — | `{ id, name, role?, task?, model?, status?, tone? }` per row |
| `title` | `string` | — | Header; the count renders as dotmatrix metadata |
| `label` | `string` | `title` / `"Agents"` | Accessible list label |
| `emptyLabel` | `string` | `"No agents yet"` | Empty-state message |
| `selectedId` | `string` | — | Id of the selected row (`aria-current`) |
| `onSelect` | `(agent) => void` | — | Makes rows buttons; reports the tapped agent |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare list |
| `size` | `"sm" \| "md"` | `"md"` | Row density |
| `children` | `ReactNode` | — | Custom list content, replaces rows |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-list`, `agent-list-item`, `agent-list-row`, `agent-list-empty`, `agent-list-count`.

## Motion

- Rows cascade in on mount through the shared `s02-list-in` stagger (max 10 items, 290ms cap) and collapse to the final state under `prefers-reduced-motion`.
- Selectable rows carry a 150ms `--ease-snappy` press state (`active:bg-accent active:scale-[0.995]`) with a `motion-reduce` escape.
- The header count re-keys on change and pops (`s02-pop-in`); the empty state pops in too.

## Accessibility

- Rows are a real list; selectable rows are native buttons with visible focus rings and `aria-current` on the selection.
- Status is text in every pill, never colour alone.

## Do / don't

- Do keep `task` to one line — it truncates.
- Don't nest interactive controls inside rows; select or navigate at the row level.
