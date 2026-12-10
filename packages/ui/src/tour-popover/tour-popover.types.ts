import type * as React from "react"

export interface TourPopoverProps {
  /** Step heading. Swapped by the caller as the tour advances. */
  title: React.ReactNode
  /** Step body copy. */
  description?: React.ReactNode
  /** 1-based current step, shown as "Step X of Y" with progress dots. */
  currentStep: number
  /** Total number of steps in the tour. */
  totalSteps: number
  /** Advance to the next step (not called on the last step). */
  onNext?: () => void
  /** Return to the previous step. The Back button only renders when provided. */
  onBack?: () => void
  /** Skip the tour. Rendered as a text button and wired to the X dismiss. */
  onSkip?: () => void
  /** Finish the tour from the last step. */
  onDone?: () => void
  nextLabel?: string
  doneLabel?: string
  backLabel?: string
  skipLabel?: string
  /** Accessible label when `children` is icon-only. */
  triggerLabel?: string
  /** Accessible label for the X (skip/dismiss) button. */
  dismissLabel?: string
  /** Trigger content. Defaults to an outlined "Take the tour" button. */
  children?: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Panel class merged after the variant classes. */
  className?: string
}
