import type * as React from "react"

export interface BlockCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Rendered content. */
  children?: React.ReactNode
  /** Block name shown in the header, e.g. "Hero". */
  title?: string
  /** Block type label rendered as a badge, e.g. "Hero", "Text", "CTA". */
  blockType?: string
  /** Telemetry identifier shown in dotmatrix type, e.g. "#B-1042". */
  blockId?: string
  /** Optional secondary line under the title. */
  description?: string
  /** Controlled visibility. Omit to manage it internally. */
  visible?: boolean
  /** Initial visibility when uncontrolled. Defaults to `true`. */
  defaultVisible?: boolean
  /** Fired when the visibility switch changes. */
  onVisibleChange?: (visible: boolean) => void
  /** When provided, a duplicate action button is rendered. */
  onDuplicate?: () => void
  /** When provided, a delete action button is rendered. */
  onDelete?: () => void
  /** Accessible name for the drag handle affordance. */
  dragHandleLabel?: string
  /** Disables the visibility switch and the duplicate/delete actions. */
  disabled?: boolean
}
