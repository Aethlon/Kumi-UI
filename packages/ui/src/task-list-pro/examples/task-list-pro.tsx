import * as React from "react"

import { TaskListPro, type TaskListItem } from "@kumi/ui/task-list-pro"

const INITIAL: TaskListItem[] = [
  { id: "t1", title: "Rotate API keys", priority: "urgent", due: "12:00", assignee: "Atlas Relay" },
  { id: "t2", title: "Fix flaky checkout test", priority: "high", due: "17:00", assignee: "Scout" },
  { id: "t3", title: "Draft release notes", priority: "normal", assignee: "Atlas Relay" },
  { id: "t4", title: "Backfill search index", priority: "low", done: true, assignee: "Relay" },
]

export default function TaskListProDemo() {
  const [tasks, setTasks] = React.useState(INITIAL)
  const [selectedId, setSelectedId] = React.useState<string | undefined>("t2")
  const selected = tasks.find((task) => task.id === selectedId)

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <TaskListPro
        title="Today"
        tasks={tasks}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onToggle={(id, done) =>
          setTasks((current) =>
            current.map((task) => (task.id === id ? { ...task, done } : task)),
          )
        }
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selected ? `selected: ${selected.title}` : "no selection"}
      </p>
    </div>
  )
}
