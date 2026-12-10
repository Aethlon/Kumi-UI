import type * as React from "react"

export interface ClockDisplayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small heading above the time. Default `"Local time"`. */
  label?: string
  /** Pin the clock to a fixed moment instead of ticking live. */
  now?: Date | number | string
  /** Render seconds. Default `true`. */
  showSeconds?: boolean
  /** Render the date line under the time. Default `true`. */
  showDate?: boolean
  /** Use 12-hour time with AM/PM. Default `false` (24-hour telemetry style). */
  hour12?: boolean
  /** BCP-47 locale for `Intl.DateTimeFormat`. */
  locale?: string
  /** IANA time zone, e.g. `"UTC"`. */
  timeZone?: string
  /** Refresh cadence in ms while live. Default `1000`. */
  intervalMs?: number
}
