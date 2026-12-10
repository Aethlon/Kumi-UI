import type * as React from "react"

export interface FrameLayoutProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Outer frame title shown in the header strip. */
  title?: React.ReactNode
  /** Supporting line under the title in the header strip. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta in the header strip. */
  meta?: string
  /** Right-aligned header controls. */
  actions?: React.ReactNode
  /** Footer strip content. */
  footer?: React.ReactNode
  /** Dotmatrix telemetry meta in the footer strip. */
  footerMeta?: string
  /**
   * Frame body content — typically `FrameBody`, `FramePanel`s, or
   * `FrameSection`s. Rendered unpadded so children own spacing.
   */
  children?: React.ReactNode
}
