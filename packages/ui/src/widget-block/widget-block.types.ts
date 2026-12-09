import type * as React from "react"

/** Telemetry status shown as a dot (and optional badge) in the header. */
export type WidgetBlockStatus = "live" | "ok" | "warn" | "error" | "idle"

/** One row in the overflow menu rendered from `actions`. */
export interface WidgetBlockAction {
  /** Stable identifier passed to `onAction` when the row is chosen. */
  id: string
  /** Row label. */
  label: React.ReactNode
  /** Optional dotmatrix shortcut hint shown at the row end, e.g. "⌘P". */
  shortcut?: string
  /** Renders the row with destructive styling. */
  destructive?: boolean
  /** Disables the row. */
  disabled?: boolean
  /** Fired when the row is chosen. */
  onSelect?: () => void
}

export interface WidgetBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Content slot rendered between the header and the footer. */
  children?: React.ReactNode
  /** Widget name shown in the header. */
  title?: React.ReactNode
  /** Optional secondary line under the title. */
  subtitle?: React.ReactNode
  /** Glyph rendered inside the header icon tile. Decorative; keep it simple. */
  icon?: React.ReactNode
  /** Status dot tone in the header. Omit to render no dot. */
  status?: WidgetBlockStatus
  /** Badge label next to the status dot, e.g. "Live". */
  statusLabel?: string
  /** Overflow-menu rows. The menu button renders only when non-empty. */
  actions?: WidgetBlockAction[]
  /** Fired with the action id (and action) when a menu row is chosen. */
  onAction?: (id: string, action: WidgetBlockAction) => void
  /** Accessible name for the overflow trigger. */
  menuLabel?: string
  /** Footer meta line, rendered in dotmatrix type below a hairline. */
  meta?: React.ReactNode
  /** Disables the overflow trigger. */
  disabled?: boolean
}
