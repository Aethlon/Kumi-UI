import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskAssignment } from "@kumi/ui/task-assignment"

const ASSIGNEES = [
  { id: "builder", name: "Builder", role: "Implementation", availability: "available" as const, load: 1 },
  { id: "explorer", name: "Explorer", role: "Repository analysis", availability: "busy" as const, load: 2 },
  { id: "reviewer", name: "Reviewer", role: "Validation", availability: "available" as const, load: 0 },
  { id: "archivist", name: "Archivist", role: "Records", availability: "offline" as const },
]

export default function TaskAssignmentExample() {
  const [assigneeId, setAssigneeId] = React.useState<string | null>("builder")
  const selected = ASSIGNEES.find((assignee) => assignee.id === assigneeId)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TaskAssignment
        taskTitle="Wire the theme toggles"
        taskId="#T-482"
        assignees={ASSIGNEES}
        value={assigneeId}
        onValueChange={(id) => setAssigneeId(id)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {selected ? `Assigned · ${selected.name}` : "Unassigned"}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setAssigneeId("reviewer")}
          className="min-h-9 sm:min-h-7"
        >
          Auto-assign idle worker
        </Button>
      </div>
    </div>
  )
}
