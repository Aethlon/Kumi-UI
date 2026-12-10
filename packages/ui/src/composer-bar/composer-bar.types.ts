import type * as React from "react"

export interface ComposerBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Field area rendered between the attachment and action rows. */
  children?: React.ReactNode
  /** Attachment chips/tray rendered above the field. */
  attachments?: React.ReactNode
  /** Controls rendered at the start of the action row (below the field). */
  leadingActions?: React.ReactNode
  /** Controls rendered at the end of the action row (below the field). */
  trailingActions?: React.ReactNode
  /** Footer node rendered under the action row (e.g. a ComposerFooterBar). */
  footer?: React.ReactNode
  /** Dims the shell and blocks pointer interaction affordances. */
  disabled?: boolean
  /** Marks the shell busy while a reply/tool run is streaming. */
  streaming?: boolean
}
