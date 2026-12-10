import type * as React from "react"

export interface SendButtonGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Primary send button label. */
  label?: string
  /** Menu item that sends immediately. */
  sendNowLabel?: string
  /** Menu item that schedules the message. */
  scheduleLabel?: string
  disabled?: boolean
  loading?: boolean
  onSend?: () => void
  onSchedule?: () => void
}
