import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ActionItemCard, type ActionItemCardProps } from "@kumi/ui/action-item-card"

type Task = Pick<
  ActionItemCardProps,
  "title" | "description" | "owner" | "due" | "priority"
> & { id: string }

const TASKS: Task[] = [
  {
    id: "recap",
    title: "Send the Q3 recap to finance",
    description: "Include the churn table and the revised forecast.",
    owner: "Mina Rao",
    due: "Thu · 17:00",
    priority: "high",
  },
  {
    id: "room",
    title: "Book the review room",
    owner: "Alex Chen",
    due: "Fri · 09:00",
    priority: "normal",
  },
  {
    id: "vendor",
    title: "Confirm vendor signatures",
    description: "Two countersignatures still outstanding.",
    owner: "Priya Nair",
    due: "Mon · 12:00",
    priority: "urgent",
  },
]

export default function ActionItemCardExample() {
  const [done, setDone] = React.useState<string[]>([])
  const [runId, setRunId] = React.useState(0)

  function toggle(id: string, checked: boolean) {
    setDone((prev) =>
      checked ? [...prev.filter((v) => v !== id), id] : prev.filter((v) => v !== id),
    )
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      {TASKS.map((task) => (
        <ActionItemCard
          key={`${runId}-${task.id}`}
          title={task.title}
          description={task.description}
          owner={task.owner}
          due={task.due}
          priority={task.priority}
          onCheckedChange={(checked) => toggle(task.id, checked)}
        />
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={done.length === 0}
          onClick={() => {
            setDone([])
            setRunId((value) => value + 1)
          }}
          className="min-h-10 sm:min-h-7"
        >
          Reset tasks
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {done.length} of {TASKS.length} done
        </p>
      </div>
    </div>
  )
}
