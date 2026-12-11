import * as React from "react"
import {
  CameraIcon as Camera,
  CubeIcon as Cube,
  FilmSlateIcon as FilmSlate,
  PaletteIcon as Palette,
  SparkleIcon as Sparkle,
  LayoutGridIcon as SquaresFour,
  CheckIcon as Check,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { stylePickerVariants, type StylePickerVariantProps } from "./style-picker.variants"
import { DEFAULT_STYLE_OPTIONS, type StylePickerProps } from "./style-picker.types"

const TONE_CLASS: Record<string, string> = {
  sky: "bg-rx-sky/15 text-rx-sky",
  emerald: "bg-rx-emerald/15 text-rx-emerald",
  amber: "bg-rx-amber/15 text-rx-amber",
  violet: "bg-rx-violet/15 text-rx-violet",
  cyan: "bg-rx-cyan/15 text-rx-cyan",
  rose: "bg-rx-rose/15 text-rx-rose",
  orange: "bg-rx-orange/15 text-rx-orange",
}

function iconFor(id: string) {
  switch (id) {
    case "photographic": return Camera
    case "3d": return Cube
    case "pixel": return SquaresFour
    case "watercolor": return Palette
    case "cinematic": return FilmSlate
    default: return Sparkle
  }
}

function StylePicker({
  className,
  variant,
  size,
  options = DEFAULT_STYLE_OPTIONS,
  value,
  defaultValue = "photographic",
  onValueChange,
  disabled = false,
  ...props
}: StylePickerProps & StylePickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const active = value ?? internal

  function choose(id: string) {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }

  return (
    <div data-slot="style-picker" className={cn(stylePickerVariants({ variant, size }), className)} {...props}>
      <div role="radiogroup" aria-label="Style preset" aria-disabled={disabled || undefined} className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const Icon = iconFor(option.id)
          const selected = active === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={option.label}
              disabled={disabled}
              onClick={() => choose(option.id)}
              data-slot="style-picker-option"
              className={cn(
                "flex min-h-11 min-w-0 cursor-pointer flex-col gap-2 rounded-lg border p-2.5 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50",
                selected ? "border-brand/60 bg-accent/60" : "border-border/35 bg-card hover:border-border hover:bg-accent/40",
              )}
            >
              <span className={cn("flex h-10 items-center justify-center rounded-md", TONE_CLASS[option.tone ?? "sky"])}>
                <Icon size={16} weight="light" aria-hidden />
              </span>
              <span className="flex min-w-0 items-center gap-1">
                <span className="truncate text-sm font-normal text-foreground">{option.label}</span>
                {selected ? <Check size={14} weight="light" aria-hidden className="shrink-0 text-brand" /> : null}
              </span>
              {option.description ? (
                <span className="line-clamp-2 text-xs font-normal text-muted-foreground">{option.description}</span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { StylePicker }
