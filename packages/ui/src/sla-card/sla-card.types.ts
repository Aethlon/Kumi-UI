import type * as React from "react"

export interface SlaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Customer-facing service the contract covers. */
  service?: string
  /** Contracted uptime target in percent. */
  target?: number
  /** Measured uptime over the window, in percent. */
  actual: number
  windowLabel?: string
  breachMinutes?: number
  /** Shown when the contract is missed, e.g. "SERVICE CREDITS AT RISK". */
  breachLabel?: string
}
