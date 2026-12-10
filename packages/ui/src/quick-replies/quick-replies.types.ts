import type * as React from "react"

export interface QuickReplyItem {
  /** Stable reply id. */
  id: string
  /** Visible chip label, also sent on select. */
  label: string
  /** Disable this chip. */
  disabled?: boolean
}

/** A reply can be given as a plain string or a full item. */
export type QuickReplyInput = string | QuickReplyItem

export interface QuickRepliesProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** Replies rendered as chips. */
  replies: QuickReplyInput[]
  /** Called with the normalized reply when a chip is tapped. */
  onSelect?: (reply: QuickReplyItem) => void
  /** Group label for assistive tech. Defaults to `Quick replies`. */
  label?: string
  /** Disable every chip. */
  disabled?: boolean
}
