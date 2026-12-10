import type * as React from "react"

export interface LoadingOverlayProps {
  /** Status text announced to assistive tech and shown under the spinner. */
  label?: string
  /** Supporting copy under the label. */
  description?: React.ReactNode
  /** Visibility. Defaults to `true` (render inside a relative parent). */
  open?: boolean
  /** Backdrop class merged after the variant classes. */
  className?: string
}
