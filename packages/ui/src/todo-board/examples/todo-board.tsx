import * as React from "react"

import { TodoBoard, type TodoTask } from "@kumi/ui/todo-board"

const INITIAL: TodoTask[] = [
  { id: "t1", title: "Draft release notes", column: "todo", detail: "T-1042" },
  { id: "t2", title: "Fix flaky checkout test", column: "doing", detail: "T-1038" },
  { id: "t3", title: "Rotate API keys", column: "done", detail: "T-1017" },
  { id: "t4", title: "Backfill search index", column: "todo", detail: "T-1045" },
]

export default function TodoBoardDemo() {
  const [tasks, setTasks] = React.useState(INITIAL)

  return (
    <TodoBoard
      title="Sprint board"
      tasks={tasks}
      onToggle={(id, done) =>
        setTasks((current) =>
          current.map((task) =>
            task.id === id ? { ...task, column: done ? "done" : "todo" } : task,
          ),
        )
      }
    />
  )
}
