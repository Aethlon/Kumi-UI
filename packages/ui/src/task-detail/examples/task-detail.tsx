import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskDetail } from "@kumi/ui/task-detail"
import { TaskMeta } from "@kumi/ui/task-meta"

export default function TaskDetailDemo() {
  const [done, setDone] = React.useState(false)

  return (
    <TaskDetail
      title="Rotate API keys"
      taskId="T-1042"
      description="Regenerate the production keys, update the vault copies, and confirm the deploy picked them up."
      status={done ? "done" : "doing"}
      meta={
        <TaskMeta
          variant="plain"
          assignee="atlas"
          due="Fri 17:00"
          priority="high"
          status={done ? "done" : "in progress"}
        />
      }
      primaryActionLabel={done ? "Reopen task" : "Mark done"}
      onPrimaryAction={() => setDone((value) => !value)}
    >
      <Button variant="ghost" size="sm" disabled={done}>
        Add note
      </Button>
    </TaskDetail>
  )
}
