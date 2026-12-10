export interface SendLaterProps {
  /** The queued message text. */
  message: string
  /** When it will send. Accepts a Date or a pre-formatted label. */
  scheduledFor: Date | string
  /** Fired when Undo is pressed (row switches to its undone state). */
  onUndo?: () => void
  /** Fired when the undone message is restored to the queue. */
  onRestore?: () => void
  /** Fired by “Send now”; hides the row action after firing (parent owns removal). */
  onSendNow?: () => void
  disabled?: boolean
  className?: string
}
