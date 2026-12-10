import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskQueuePanel, type QueuedTask } from "@kumi/ui/task-queue-panel"

const INITIAL_TASKS: QueuedTask[] = [
  { id: "t1", title: "Wire the theme toggles", detail: "settings.tsx", priority: "high", assignee: "Builder", wait: "02:14" },
  { id: "t2", title: "Map the call graph", detail: "repo scan", priority: "normal", assignee: "Explorer", wait: "01:02" },
  { id: "t3", title: "Archive stale branches", priority: "low", wait: "00:31" },
]

export default function TaskQueuePanelExample() {
  const [tasks, setTasks] = React.useState(INITIAL_TASKS)
  const [selected, setSelected] = React.useState("")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TaskQueuePanel
        tasks={tasks}
        onRemove={(task) => setTasks((current) => current.filter((item) => item.id !== task.id))}
        onSelectTask={(task) => setSelected(task.title)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {selected ? `Selected · ${selected}` : `${tasks.length} queued`}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setTasks(INITIAL_TASKS)}
          className="min-h-9 sm:min-h-7"
        >
          Reset queue
        </Button>
      </div>
    </div>
  )
}
