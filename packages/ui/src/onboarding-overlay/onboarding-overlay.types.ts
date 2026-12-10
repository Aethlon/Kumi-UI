import type * as React from "react"

export interface OnboardingOverlayProps {
  /** Welcome heading. */
  title: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Dotmatrix eyebrow above the title (e.g. "Welcome"). */
  eyebrow?: string
  /** Checklist rows rendered with check icons. */
  highlights?: string[]
  /** Primary action label. Clicking runs `onPrimaryAction` and dismisses. */
  primaryActionLabel?: string
  onPrimaryAction?: () => void
  /** Secondary action label. Clicking runs `onSecondaryAction` and dismisses. */
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
  /** Accessible label for the X button. */
  closeLabel?: string
  /** Called on any dismiss path (X, primary or secondary). */
  onDismiss?: () => void
  open?: boolean
  defaultOpen?: boolean
  /** Card class merged after the variant classes. */
  className?: string
}
