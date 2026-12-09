import type * as React from "react"

export interface SamplerPickerOption {
  id: string
  label: string
  description: string
  speed?: "Fast" | "Balanced" | "Precise"
}

export interface SamplerPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SamplerPickerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  disabled?: boolean
}

export const DEFAULT_SAMPLER_OPTIONS: SamplerPickerOption[] = [
  { id: "euler-a", label: "Euler a", description: "Ancestral noise each step — varied, slightly soft results.", speed: "Fast" },
  { id: "euler", label: "Euler", description: "Deterministic and quick. A safe everyday sampler.", speed: "Fast" },
  { id: "dpm2m-karras", label: "DPM++ 2M Karras", description: "High quality at low step counts. The recommended default.", speed: "Balanced" },
  { id: "dpm-sde", label: "DPM++ SDE", description: "Stochastic detail recovery for photographic work.", speed: "Precise" },
  { id: "ddim", label: "DDIM", description: "Stable, reproducible — best for img2img consistency.", speed: "Balanced" },
  { id: "unipc", label: "UniPC", description: "Unified predictor; strong detail in fewer steps.", speed: "Precise" },
]
