import { KanbanBoard } from "@/components/ui/kanban-board"

export default function KanbanBoardDemo() {
  return (
    <KanbanBoard
      columns={[
        { id: "todo", title: "Todo", cards: [{ id: "1", title: "Cache telemetry frames", meta: "P2 · 2D" }, { id: "2", title: "Retry policy for tools", meta: "P3" }] },
        { id: "doing", title: "Doing", cards: [{ id: "3", title: "Consolidate settings panels", meta: "RUNNING" }] },
        { id: "done", title: "Done", cards: [{ id: "4", title: "Token theme tokens", meta: "SHIPPED" }] },
      ]}
    />
  )
}
