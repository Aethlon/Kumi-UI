import type * as React from "react"

export interface AttachmentButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Visible label. */
  label?: string
  /** Number of attached files already added. */
  count?: number
  /** Maximum attachments; reaching it disables the button. */
  maxCount?: number
  onAttach?: React.MouseEventHandler<HTMLButtonElement>
}
