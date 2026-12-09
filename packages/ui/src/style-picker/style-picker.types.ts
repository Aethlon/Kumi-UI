import type * as React from "react"

export interface StylePickerOption {
  id: string
  label: string
  description?: string
  tone?: "sky" | "emerald" | "amber" | "violet" | "cyan" | "rose" | "orange"
}

export interface StylePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: StylePickerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  disabled?: boolean
}

export const DEFAULT_STYLE_OPTIONS: StylePickerOption[] = [
  { id: "photographic", label: "Photographic", description: "Natural light, real texture", tone: "sky" },
  { id: "anime", label: "Anime", description: "Cel shading, expressive line", tone: "rose" },
  { id: "3d", label: "3D render", description: "Soft studio volume", tone: "violet" },
  { id: "pixel", label: "Pixel", description: "16-bit sprite palette", tone: "emerald" },
  { id: "watercolor", label: "Watercolor", description: "Painted washes, paper grain", tone: "cyan" },
  { id: "cinematic", label: "Cinematic", description: "Anamorphic stills, haze", tone: "amber" },
]
