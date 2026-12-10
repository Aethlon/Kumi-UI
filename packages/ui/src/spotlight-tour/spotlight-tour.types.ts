import type * as React from "react"

export interface SpotlightTourStep {
  /** Step heading. */
  title: React.ReactNode
  /** Step body copy. */
  description?: React.ReactNode
  /** Dotmatrix label naming the feature this step spotlights. */
  targetLabel?: string
}

export interface SpotlightTourProps {
  /** Ordered tour steps. The tour renders nothing when empty or closed. */
  steps: SpotlightTourStep[]
  /** Controlled 0-based step index. */
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Called when Done finishes the last step. */
  onComplete?: () => void
  /** Called when the tour is skipped, dismissed or closed with Escape. */
  onSkip?: () => void
  /** Backdrop class merged after the default overlay classes. */
  className?: string
}
