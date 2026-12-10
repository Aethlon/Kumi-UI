import type * as React from "react"

export type ActionItemPriority = "low" | "normal" | "high" | "urgent"

export interface ActionItemCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Task title. */
  title: React.ReactNode
  /** Optional supporting detail. */
  description?: React.ReactNode
  /** Responsible owner, shown with a User icon. */
  owner?: React.ReactNode
  /** Due label, shown with a CalendarBlank icon (dotmatrix). */
  due?: React.ReactNode
  /** Priority Badge. Defaults to "normal". */
  priority?: ActionItemPriority
  /** Controlled completed state. */
  checked?: boolean
  /** Initial completed state when uncontrolled. */
  defaultChecked?: boolean
  /** Disables the checkbox. */
  disabled?: boolean
  /** Fired with the next completed state. */
  onCheckedChange?: (checked: boolean) => void
}
