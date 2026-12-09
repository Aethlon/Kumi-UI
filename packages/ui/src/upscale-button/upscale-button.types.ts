import type * as React from "react"

export type UpscaleScale = 2 | 4

export interface UpscaleButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Source width in px used for the output-size readout. */
  sourceSize?: number
  /** Controlled loading state. Omit to run the built-in progress internally. */
  loading?: boolean
  disabled?: boolean
  onUpscale?: (scale: UpscaleScale) => void
  label?: string
}
