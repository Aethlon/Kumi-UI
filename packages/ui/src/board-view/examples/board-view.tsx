import * as React from "react"

import { BoardView, type BoardColumn } from "@kumi/ui/board-view"

const COLUMNS: BoardColumn[] = [
  {
    id: "todo",
    title: "To do",
    tone: "sky",
    cards: [
      { id: "c1", title: "Draft launch notes", labels: ["docs"], meta: "#B101", due: "FRI 12", priority: "normal", assignee: "JK" },
      { id: "c2", title: "Audit icon weights", labels: ["design"], meta: "#B107", priority: "low" },
    ],
  },
  {
    id: "doing",
    title: "In progress",
    tone: "amber",
    cards: [
      { id: "c3", title: "Board prototype", description: "Drag states pending", labels: ["ui", "q1"], meta: "#B115", due: "THU 11", priority: "high", assignee: "AR" },
    ],
  },
  {
    id: "done",
    title: "Done",
    tone: "emerald",
    cards: [{ id: "c4", title: "Token ladder pass", labels: ["tokens"], meta: "#B090", priority: "normal", assignee: "JK" }],
  },
]

export function BoardViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("c3")
  const selected = COLUMNS.flatMap((column) => column.cards).find((card) => card.id === selectedId)
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <BoardView columns={COLUMNS} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected ? selected.title.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}

export default BoardViewExample
