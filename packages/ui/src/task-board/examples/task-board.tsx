import { TaskBoard } from "@kumi/ui/task-board"

export default function TaskBoardDemo() {
  return (
    <TaskBoard
      title="Release board"
      columns={[
        {
          id: "backlog",
          title: "Backlog",
          tasks: [
            { id: "t1", title: "Audit retry token limits", meta: "T-1042", assignee: "atlas" },
            { id: "t2", title: "Add usage export", meta: "T-1045", assignee: "scout" },
          ],
        },
        {
          id: "active",
          title: "In progress",
          tasks: [
            { id: "t3", title: "Checkout refactor", meta: "T-1038 · due 17:00", assignee: "relay" },
          ],
        },
        {
          id: "review",
          title: "Review",
          tasks: [{ id: "t4", title: "Rotate API keys", meta: "T-1017", assignee: "atlas" }],
        },
      ]}
    />
  )
}
