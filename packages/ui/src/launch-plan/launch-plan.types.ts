import type * as React from "react"

export type LaunchPlanStatus = "not-started" | "in-progress" | "in-review" | "blocked" | "done"

export type LaunchPlanPriority = "low" | "medium" | "high"

export type LaunchPlanGroupTone = "emerald" | "violet" | "rose" | "sky" | "amber"

export interface LaunchPlanOwner {
  name: string
  email?: string
}

export interface LaunchPlanTask {
  id: string
  title: string
  detail?: string
  owner?: LaunchPlanOwner
  status?: LaunchPlanStatus
  priority?: LaunchPlanPriority
  /** Sparkline series (oldest first); normalized for display. */
  progress?: number[]
  due?: string
}

export interface LaunchPlanGroup {
  id: string
  label: string
  tone?: LaunchPlanGroupTone
  tasks: LaunchPlanTask[]
}

export interface LaunchPlanProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card title. Defaults to `"Launch plan"`. */
  title?: React.ReactNode
  /** Grouped tasks to render. */
  groups: LaunchPlanGroup[]
  /** Label for the "all groups" team filter option. Defaults to `"All teams"`. */
  allTeamsLabel?: string
  /** Fired when a task's Open button is pressed. */
  onOpen?: (task: LaunchPlanTask) => void
  /** Fired after a drag-move, status cycle or priority cycle changes the groups. */
  onTasksChange?: (groups: LaunchPlanGroup[]) => void
}
