import type * as React from "react"

export interface PortalProps {
  children?: React.ReactNode
  /** Explicit DOM node to render into. Takes precedence over `target`. */
  container?: Element | DocumentFragment | null
  /** CSS selector resolved against `document` (e.g. "#portal-host"). */
  target?: string
  /** Render children inline instead of portalling them. @default false */
  disabled?: boolean
  /** Class merged onto the portal host wrapper. */
  className?: string
}
