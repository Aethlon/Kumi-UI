import type * as React from "react"

export interface TimelineTick {
  /** Numeric position on the scrubber scale. */
  value: number
  /** Short label rendered under the ruler, e.g. "03:00". */
  label: string
}

export type TimelineMarkerTone = "brand" | "emerald" | "amber" | "rose" | "muted"

export interface TimelineMarker {
  /** Numeric position on the scrubber scale. */
  value: number
  /** Event label, announced in the readout when the playhead is nearest. */
  label: string
  /** Signal colour for the marker diamond. Defaults to "brand". */
  tone?: TimelineMarkerTone
}

export interface TimelineScrubberProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Accessible name for the slider and the visible label. */
  label?: string
  /** Controlled playhead value. */
  value?: number
  /** Initial value when uncontrolled. Defaults to `min`. */
  defaultValue?: number
  /** Fired with the new playhead value while scrubbing or playing. */
  onValueChange?: (value: number) => void
  /** Scale minimum. Defaults to 0. */
  min?: number
  /** Scale maximum. Defaults to 100. */
  max?: number
  /** Scrub and playback step. Defaults to 1. */
  step?: number
  /** Ruler ticks. When omitted, five evenly spaced numeric ticks are drawn. */
  ticks?: TimelineTick[]
  /** Event markers drawn on the ruler; passed markers take their tone. */
  markers?: TimelineMarker[]
  /** Formats a numeric value for the readout. Defaults to a plain integer. */
  formatValue?: (value: number) => string
  /** Hides the event markers. Defaults to true. */
  showMarkers?: boolean
  /** Disables scrubbing and playback. */
  disabled?: boolean
}
