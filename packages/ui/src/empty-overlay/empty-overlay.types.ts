import type * as React from "react"

export interface EmptyOverlayProps {
  /** Empty-state heading. */
  title: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Call-to-action button label. */
  actionLabel?: string
  onAction?: () => void
  /** Visibility. Defaults to `true` (render inside a relative parent). */
  open?: boolean
  /** Backdrop class merged after the default overlay classes. */
  className?: string
}
