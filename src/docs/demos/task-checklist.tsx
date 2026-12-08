import { TaskChecklist } from "@/components/ui/task-checklist"

export default function TaskChecklistDemo() {
  return (
    <TaskChecklist
      steps={[
        { label: "Explore repository", state: "done", detail: "0.8s" },
        { label: "Identify affected files", state: "done", detail: "1.1s" },
        { label: "Generate implementation plan", state: "running" },
        { label: "Implement changes", state: "pending" },
        { label: "Validate and review", state: "pending" },
      ]}
    />
  )
}
