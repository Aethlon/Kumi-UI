# Kanban Board

A horizontally scrollable board of columns and draggable cards. Cards move between columns by drag-and-drop or by the per-card arrow buttons, and every move is announced in a polite live region.

## Installation

```bash
npx shadcn@latest add @kumi/kanban-board
```

## Usage

```tsx
import { KanbanBoard } from "@kumi/ui/kanban-board"

export default function KanbanBoardDemo() {
  return (
    <KanbanBoard
      columns={[
        { id: "todo", title: "Todo", cards: [{ id: "1", title: "Cache telemetry frames", meta: "P2 · 2D" }] },
        { id: "doing", title: "Doing", cards: [{ id: "3", title: "Consolidate settings panels", meta: "RUNNING" }] },
      ]}
      onMove={(cardId, toColumn) => console.log(cardId, toColumn)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `KanbanColumn[]` | — | `id`, `title` and `cards[]` (`id`, `title`, `meta?`). |
| `onMove` | `(cardId: string, toColumn: string) => void` | — | Fired after a drag-drop or arrow move lands. |
| `className` | `string` | — | Merged onto the scrolling root. |

## Accessibility

- The board is a labelled `region`; each column list is labelled with its title, and each card's arrow buttons carry the card title in their `aria-label`.
- Moves are announced through `role="status" aria-live="polite"`; the arrow path is fully keyboard operable, and visible focus rings are never removed.
- Arrow controls are 44px on touch and shrink to compact icon buttons from `sm:` up; they are always visible on touch (no hover-only affordance).

## Motion

- Columns tween their background/ring on drag-over (`--duration-micro`, `--ease-snappy`), and the drop-target ring fades in rather than snapping.
- Cards play a one-shot `s02-pop-in` when they mount in a column, so a moved card visibly lands in its destination; count badges replay the same pop on change.
- No looping animation. Every transition is disabled under `prefers-reduced-motion`, and the board still renders its final state.

## When to use

- Agent work queues, triage boards, and run pipelines where cards move between stages.

## When not to use

- For a read-only grouped list, use `data-list`; for a single run's steps, use `step-timeline`.
