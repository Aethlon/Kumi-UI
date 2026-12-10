import type * as React from "react"

export interface ComposerActionsProps {
  /** Attach button handler. The button renders only when this is provided. */
  onAttach?: () => void
  /** Mic button handler. The button renders only when this is provided. */
  onMic?: () => void
  /** Controlled mic pressed state. Falls back to internal state. */
  micPressed?: boolean
  onMicPressChange?: (pressed: boolean) => void
  /** Send handler for the trailing SendButton. */
  onSubmit?: () => void
  /** Stop handler; swaps the send button to stop while `streaming`. */
  onStop?: () => void
  streaming?: boolean
  /** When false, the send button is disabled (e.g. empty draft). */
  canSend?: boolean
  disabled?: boolean
  /** Set false to hide the send button entirely. */
  showSend?: boolean
  attachLabel?: string
  micLabel?: string
  /** Extra controls rendered after attach/mic, before the trailing cluster. */
  children?: React.ReactNode
  /** Extra controls rendered just before the send button. */
  trailingActions?: React.ReactNode
  className?: string
}
