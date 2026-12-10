import type * as React from "react"

import type { ChatPresence } from "../chat-header/chat-header.types"

export interface ChatRoomProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Conversation title shown in the header. */
  title: string
  /** Secondary header line (topic, member count, …). */
  subtitle?: string
  /** Presence state for the header avatar dot. */
  presence?: ChatPresence
  /** Header avatar initials; derived from `title` when omitted. */
  initials?: string
  /** Trailing header actions. */
  headerActions?: React.ReactNode
  /** Dotmatrix hint rendered in the footer. */
  footerHint?: React.ReactNode
  /** Composer placeholder. */
  inputPlaceholder?: string
  /** Disables the composer input and attach button. */
  inputDisabled?: boolean
  /** Disables sending independently of the input. */
  sendDisabled?: boolean
  /** Fires with trimmed text when the user sends a message. */
  onSend?: (value: string) => void
  /** Message rows rendered in the scrolling list. */
  children?: React.ReactNode
}
