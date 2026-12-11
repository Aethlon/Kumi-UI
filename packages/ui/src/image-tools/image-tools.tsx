import * as React from "react"
import { ArrowCounterClockwiseIcon as ArrowCounterClockwise, CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { imageToolsVariants } from "./image-tools.variants"
import type { ImageToolsAdjustments, ImageToolsProps } from "./image-tools.types"

const DEFAULT_ADJUSTMENTS: ImageToolsAdjustments = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  blur: 0,
}

type AdjustmentKey = keyof ImageToolsAdjustments

const CONTROLS: {
  key: AdjustmentKey
  label: string
  min: number
  max: number
  step: number
  unit: string
}[] = [
  { key: "brightness", label: "Brightness", min: 0, max: 200, step: 1, unit: "%" },
  { key: "contrast", label: "Contrast", min: 0, max: 200, step: 1, unit: "%" },
  { key: "saturation", label: "Saturation", min: 0, max: 200, step: 1, unit: "%" },
  { key: "blur", label: "Blur", min: 0, max: 20, step: 0.5, unit: "px" },
]

const PRESETS: { label: string; values: ImageToolsAdjustments }[] = [
  { label: "Original", values: { ...DEFAULT_ADJUSTMENTS } },
  { label: "Vivid", values: { brightness: 105, contrast: 115, saturation: 160, blur: 0 } },
  { label: "Mono", values: { brightness: 102, contrast: 112, saturation: 0, blur: 0 } },
  { label: "Soft", values: { brightness: 112, contrast: 88, saturation: 80, blur: 3 } },
]

/** CSS `filter` string for a set of adjustments — the same value the preview uses. */
function buildImageFilter(adjustments: ImageToolsAdjustments) {
  return `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%) blur(${adjustments.blur}px)`
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])
  return reduced
}

function ImageTools({
  src,
  alt,
  label = "Image adjustments",
  adjustments: controlledAdjustments,
  defaultAdjustments,
  onAdjustmentsChange,
  onApply,
  showPresets = true,
  showReadout = true,
  aspect = "video",
  tone = "default",
  className,
  ...props
}: ImageToolsProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [internal, setInternal] = React.useState<ImageToolsAdjustments>(() => ({
    ...DEFAULT_ADJUSTMENTS,
    ...defaultAdjustments,
  }))
  const [applied, setApplied] = React.useState(false)
  const adjustments = controlledAdjustments ?? internal
  const filter = buildImageFilter(adjustments)
  const labelIdPrefix = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const isDefault =
    adjustments.brightness === DEFAULT_ADJUSTMENTS.brightness &&
    adjustments.contrast === DEFAULT_ADJUSTMENTS.contrast &&
    adjustments.saturation === DEFAULT_ADJUSTMENTS.saturation &&
    adjustments.blur === DEFAULT_ADJUSTMENTS.blur

  const setAdjustments = React.useCallback(
    (next: ImageToolsAdjustments) => {
      if (controlledAdjustments === undefined) setInternal(next)
      setApplied(false)
      onAdjustmentsChange?.(next, buildImageFilter(next))
    },
    [controlledAdjustments, onAdjustmentsChange],
  )

  const setKey = (key: AdjustmentKey, value: number) =>
    setAdjustments({ ...adjustments, [key]: value })

  const reset = () => setAdjustments({ ...DEFAULT_ADJUSTMENTS })

  return (
    <div
      data-slot="image-tools"
      className={cn(imageToolsVariants({ tone, aspect }), className)}
      {...props}
    >
      <div
        data-slot="image-tools-preview"
        className="w-full min-w-0 overflow-hidden rounded-lg border border-border/35 bg-muted"
      >
        <img
          src={src}
          alt={alt}
          style={{ filter }}
          className={cn(
            "size-full object-cover",
            !reducedMotion &&
              "transition-[filter] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          )}
        />
      </div>

      {showPresets ? (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Adjustment presets">
          {PRESETS.map((preset) => {
            const active =
              adjustments.brightness === preset.values.brightness &&
              adjustments.contrast === preset.values.contrast &&
              adjustments.saturation === preset.values.saturation &&
              adjustments.blur === preset.values.blur
            return (
              <Button
                key={preset.label}
                variant={active ? "default" : "outline"}
                size="sm"
                aria-pressed={active}
                onClick={() => setAdjustments({ ...preset.values })}
                className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100"
              >
                {preset.label}
              </Button>
            )
          })}
        </div>
      ) : null}

      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        {CONTROLS.map((control) => {
          const value = adjustments[control.key]
          const deviated = value !== DEFAULT_ADJUSTMENTS[control.key]
          return (
            <div key={control.key} className="flex min-w-0 flex-col gap-1.5">
              <div className="flex min-w-0 items-center justify-between gap-2">
                <span id={`${labelIdPrefix}-${control.key}-label`} className="text-sm font-normal text-foreground">
                  {control.label}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {value}
                    {control.unit}
                  </span>
                  {deviated ? (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Reset ${control.label.toLowerCase()}`}
                      onClick={() => setKey(control.key, DEFAULT_ADJUSTMENTS[control.key])}
                      className="min-h-11 min-w-11 active:scale-[0.98] motion-reduce:active:scale-100"
                    >
                      <ArrowCounterClockwise size={16} weight="light" />
                    </Button>
                  ) : null}
                </span>
              </div>
              <Slider
                aria-labelledby={`${labelIdPrefix}-${control.key}-label`}
                value={[value]}
                min={control.min}
                max={control.max}
                step={control.step}
                onValueChange={(next) =>
                  setKey(control.key, Array.isArray(next) ? (next[0] ?? 0) : next)
                }
                className="w-full"
              />
            </div>
          )
        })}
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2 border-t border-border/35 pt-3">
        {showReadout ? (
          <Badge variant="outline" className="max-w-full truncate font-dotmatrix">
            {filter}
          </Badge>
        ) : null}
        <span className="ml-auto flex shrink-0 items-center gap-1.5">
          <Button variant="ghost" size="sm" disabled={isDefault} onClick={reset} className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100">
            <ArrowCounterClockwise size={16} weight="light" />
            Reset
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => {
              setApplied(true)
              onApply?.(adjustments, filter)
            }}
            className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <Check size={16} weight="light" />
            <span
              key={applied ? "applied" : "apply"}
              className="s02-pop-in inline-flex motion-reduce:animate-none"
            >
              {applied ? "Applied" : "Apply"}
            </span>
          </Button>
        </span>
        <span className="sr-only" aria-live="polite">
          {applied ? `${label} applied: ${filter}` : ""}
        </span>
      </div>
    </div>
  )
}

export { ImageTools, buildImageFilter, DEFAULT_ADJUSTMENTS as defaultImageAdjustments }
