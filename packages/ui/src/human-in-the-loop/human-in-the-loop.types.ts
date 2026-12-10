export type HumanTaskPriority = "low" | "normal" | "high" | "urgent"

export interface HumanTaskItem {
  id: string
  title: string
  detail?: string
  agent?: string
  priority?: HumanTaskPriority
  requestedAt?: string
}

export interface HumanInTheLoopProps {
  tasks: HumanTaskItem[]
  title?: string
  subtitle?: string
  onApproveTask?: (id: string) => void
  onDenyTask?: (id: string) => void
  onEscalateTask?: (id: string) => void
  approveLabel?: string
  density?: "comfortable" | "compact"
  className?: string
}
