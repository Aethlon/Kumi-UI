import type * as React from "react"

export interface ModelPickerGenOption {
  id: string
  label: string
  provider?: string
  /** Checkpoint size in GB (dotmatrix meta). */
  sizeGb: number
  /** Minimum VRAM in GB (dotmatrix meta). */
  vramGb: number
}

export interface ModelPickerGenProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: ModelPickerGenOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** When set, models needing more VRAM are flagged EXCEEDS BUDGET. */
  vramBudgetGb?: number
  disabled?: boolean
}

export const DEFAULT_MODEL_OPTIONS: ModelPickerGenOption[] = [
  { id: "illustrious-xl", label: "Illustrious XL", provider: "Community", sizeGb: 6.5, vramGb: 8 },
  { id: "sdxl-turbo", label: "SDXL Turbo", provider: "Stability", sizeGb: 6.0, vramGb: 6 },
  { id: "flux-schnell", label: "FLUX.1 schnell", provider: "Black Forest Labs", sizeGb: 11.9, vramGb: 12 },
  { id: "flux-dev", label: "FLUX.1 dev", provider: "Black Forest Labs", sizeGb: 23.8, vramGb: 16 },
  { id: "pony-diffusion", label: "Pony Diffusion V6", provider: "Community", sizeGb: 6.5, vramGb: 8 },
  { id: "sd35-large", label: "SD 3.5 Large", provider: "Stability", sizeGb: 16.3, vramGb: 12 },
]
