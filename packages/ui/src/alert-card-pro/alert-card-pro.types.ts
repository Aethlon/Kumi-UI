import type * as React from "react"

export type AlertCardLevel = "critical" | "warning" | "info"

export interface AlertCardProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Alert title. */
  title: string
  /** Supporting message under the title. */
  message?: string
  /** Alert level, drives the icon and badge tone. */
  level?: AlertCardLevel
  /** Source service, dotmatrix meta, e.g. "checkout-api". */
  source?: string
  /** When the alert fired, dotmatrix label, e.g. "08:42". */
  firedAt?: string
  /** Controlled acknowledged state. When omitted, the card tracks it internally. */
  acknowledged?: boolean
  /** Who acknowledged, shown after ack, e.g. "you". */
  acknowledgedBy?: string
  /** Acknowledgement time label, dotmatrix, e.g. "08:44". */
  acknowledgedAt?: string
  /** Called when the operator acknowledges the alert. */
  onAcknowledge?: () => void
  /** Acknowledgement button label. Defaults to "Acknowledge". */
  acknowledgeLabel?: string
  /** Disables the acknowledgement button. */
  disabled?: boolean
  /** Footer content under the message. */
  children?: React.ReactNode
}
