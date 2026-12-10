import { TaskMeta } from "@kumi/ui/task-meta"

export default function TaskMetaDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <TaskMeta
        taskId="T-1042"
        assignee="atlas"
        due="Fri 17:00"
        priority="high"
        status="in progress"
        created="09:12"
        items={[{ label: "Estimate", value: "2h" }]}
      />
      <TaskMeta taskId="T-1043" variant="plain" />
    </div>
  )
}
