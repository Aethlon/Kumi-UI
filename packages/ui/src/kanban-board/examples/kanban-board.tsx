import * as React from "react"

import { KanbanBoard } from "@kumi/ui/kanban-board"

const COLUMNS = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "1", title: "Cache telemetry frames", meta: "P2 · 2D" },
      { id: "2", title: "Retry policy for tools", meta: "P3" },
    ],
  },
  {
    id: "doing",
    title: "Doing",
    cards: [{ id: "3", title: "Consolidate settings panels", meta: "RUNNING" }],
  },
  {
    id: "done",
    title: "Done",
    cards: [{ id: "4", title: "Token theme tokens", meta: "SHIPPED" }],
  },
]

const TITLES = new Map(
  COLUMNS.flatMap((column) => column.cards.map((card) => [card.id, card.title])),
)

/* Drag a card between columns, or focus a card and use the arrow buttons —
   both paths run through the same move handler and announce the result. */
export default function KanbanBoardDemo() {
  const [lastMove, setLastMove] = React.useState<string | null>(null)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <KanbanBoard
        columns={COLUMNS}
        onMove={(cardId, toColumn) => {
          setLastMove(`${TITLES.get(cardId) ?? cardId} → ${toColumn}`)
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {lastMove ?? "Drag a card between columns"}
      </p>
    </div>
  )
}
