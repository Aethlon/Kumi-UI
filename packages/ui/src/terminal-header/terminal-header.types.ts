import type * as React from "react"

export type TerminalHeaderStatus = "running" | "idle" | "done" | "error"

export interface TerminalHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Window title, truncated on narrow viewports. */
  title?: string
  /** Secondary dotmatrix line under the title (cwd, shell, profile). */
  subtitle?: string
  /** Telemetry status pill shown opposite the title. Omit to hide it. */
  status?: TerminalHeaderStatus
  /** Overrides the default status label ("Running", "Idle", ...). */
  statusLabel?: string
  /** Branch chip (hidden below md so 390px layouts keep title room). */
  branch?: string
  /** Working directory shown as dotmatrix metadata when no subtitle is set. */
  cwd?: string
  /** Trailing action controls (icon buttons, menus). */
  actions?: React.ReactNode
  /** Renders a close button when provided. */
  onClose?: () => void
  /** Accessible label for the close button. */
  closeLabel?: string
}
