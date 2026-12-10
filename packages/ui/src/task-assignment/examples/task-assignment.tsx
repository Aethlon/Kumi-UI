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
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)
  const selected = ASSIGNEES.find((assignee) => assignee.id === assigneeId)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setAssigneeId((current) => {
        const index = ASSIGNEES.findIndex((assignee) => assignee.id === current)
        return ASSIGNEES[(index + 1) % ASSIGNEES.length]?.id ?? null
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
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
          {selected ? `Assigned · ${selected.name}` : "Unassigned"} · {auto ? "AUTO" : "MANUAL"}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setAssigneeId("reviewer")}
          className="min-h-11 sm:min-h-7"
        >
          Auto-assign idle worker
        </Button>
      </div>
    </div>
  )
}
