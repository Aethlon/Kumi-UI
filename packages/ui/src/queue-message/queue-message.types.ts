export interface QueueMessageProps {
  /** Controlled queue. When omitted the composer manages its own list. */
  queue?: string[]
  defaultQueue?: string[]
  onQueueChange?: (queue: string[]) => void
  /** Fired by “Send all”; parent owns delivery (list clears uncontrolled). */
  onSendAll?: (queue: string[]) => void
  placeholder?: string
  label?: string
  /** Max queued items; the Queue button disables beyond it. */
  maxItems?: number
  disabled?: boolean
  className?: string
}
