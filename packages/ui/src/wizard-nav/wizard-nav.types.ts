import type * as React from "react"

import type { StepNavStep } from "../step-nav/step-nav.types"

export interface WizardNavProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  steps: StepNavStep[]
  /** Controlled current step index. */
  current?: number
  /** Initial step index when uncontrolled. */
  defaultCurrent?: number
  onCurrentChange?: (index: number) => void
  /** Fired when the finish action is activated on the last step. */
  onComplete?: () => void
  backLabel?: string
  nextLabel?: string
  completeLabel?: string
  /** Hide the Back/Next footer (step navigation only). */
  hideControls?: boolean
  /** Wizard panel content rendered between the steps and the footer. */
  children?: React.ReactNode
}
