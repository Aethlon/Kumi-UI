import * as React from "react"
import { CircleIcon as Circle, EyeIcon as Eye, LayersIcon as Stack } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Progress, ProgressLabel, ProgressValue } from "../progress/progress"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { maskEditorVariants, type MaskEditorVariantProps } from "./mask-editor.variants"
import type { MaskEditorProps, MaskViewMode } from "./mask-editor.types"

const MODES: { value: MaskViewMode; label: string }[] = [
  { value: "original", label: "Original" },
  { value: "mask", label: "Mask" },
  { value: "overlay", label: "Overlay" },
]

function MaskEditor({
  title = "Mask preview",
  mode,
  defaultMode = "overlay",
  onModeChange,
  opacity,
  defaultOpacity = 65,
  onOpacityChange,
  inverted,
  defaultInverted = false,
  onInvertedChange,
  coverage = 34,
  disabled = false,
  children,
  className,
  variant,
  size: density,
  ...props
}: MaskEditorProps & MaskEditorVariantProps) {
  const [internalMode, setInternalMode] = React.useState<MaskViewMode>(defaultMode)
  const [internalOpacity, setInternalOpacity] = React.useState(defaultOpacity)
  const [internalInverted, setInternalInverted] = React.useState(defaultInverted)
  const invertId = React.useId()

  const currentMode = mode ?? internalMode
  const currentOpacity = opacity ?? internalOpacity
  const currentInverted = inverted ?? internalInverted
  const clampedCoverage = Math.min(100, Math.max(0, coverage))

  function selectMode(next: MaskViewMode) {
    if (mode === undefined) setInternalMode(next)
    onModeChange?.(next)
  }

  function selectOpacity(next: number) {
    if (opacity === undefined) setInternalOpacity(next)
    onOpacityChange?.(next)
  }

  function selectInverted(next: boolean) {
    if (inverted === undefined) setInternalInverted(next)
    onInvertedChange?.(next)
  }

  const showArtwork = currentMode !== "mask"
  const overlayOpacity =
    currentMode === "original" ? 0 : currentMode === "mask" ? 1 : currentOpacity / 100

  return (
    <div
      data-slot="mask-editor"
      className={cn(maskEditorVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <Stack size={16} weight="light" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-normal text-foreground">{title}</span>
            <span className="block text-xs font-normal text-muted-foreground">
              {currentMode === "mask"
                ? "Mask only on a flat ground"
                : currentMode === "overlay"
                  ? "Mask tinted over the original"
                  : "Original, unmasked"}
            </span>
          </span>
        </span>
        <Badge variant="outline" className="font-dotmatrix uppercase">
          {currentMode}
          {currentInverted ? " · INV" : ""}
        </Badge>
      </div>

      <div
        data-slot="mask-editor-preview"
        data-mode={currentMode}
        className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/35 bg-muted/40"
      >
        <div
          aria-hidden={!showArtwork}
          className={cn(
            "absolute inset-0 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            showArtwork ? "opacity-100" : "opacity-0",
          )}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          data-slot="mask-editor-overlay"
          className="pointer-events-none absolute inset-0 transition-[opacity,filter] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          style={{
            opacity: overlayOpacity,
            filter: currentInverted ? "invert(1)" : "none",
          }}
        >
          <span className="absolute top-[14%] left-[38%] size-[24%] rounded-full bg-brand" />
          <span className="absolute top-[38%] left-[26%] h-[52%] w-[48%] rounded-t-full bg-brand" />
          <span className="absolute right-[8%] bottom-[12%] size-[16%] rounded-full bg-brand/70" />
        </div>
        {currentMode !== "original" ? (
          <span className="absolute bottom-2 left-2 rounded-md border border-border/35 bg-card px-2 py-0.5 font-dotmatrix text-[0.625rem] text-muted-foreground">
            {currentInverted ? "INVERTED" : "MASK"} · {Math.round(currentOpacity)}%
          </span>
        ) : null}
      </div>

      <ToggleGroup
        aria-label="Mask preview mode"
        data-slot="mask-editor-mode"
        variant="outline"
        size="sm"
        value={[currentMode]}
        disabled={disabled}
        onValueChange={(values) => {
          const next = values[0] as MaskViewMode | undefined
          if (next) selectMode(next)
        }}
        className="mt-3 flex-wrap"
      >
        {MODES.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            aria-label={`Show ${option.label.toLowerCase()} view`}
            className="focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {option.value === "original" ? (
              <Eye size={16} weight="light" aria-hidden />
            ) : option.value === "mask" ? (
              <Circle size={16} weight="light" aria-hidden />
            ) : (
              <Stack size={16} weight="light" aria-hidden />
            )}
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-normal text-foreground">Overlay opacity</span>
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            {Math.round(currentOpacity)}%
          </span>
        </div>
        <Slider
          aria-label="Mask overlay opacity"
          value={[currentOpacity]}
          min={0}
          max={100}
          step={5}
          disabled={disabled || currentMode === "mask"}
          onValueChange={(values) =>
            selectOpacity(Array.isArray(values) ? (values[0] ?? currentOpacity) : currentOpacity)
          }
          className="mt-2"
        />
      </div>

      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <Switch
            id={invertId}
            size="sm"
            checked={currentInverted}
            disabled={disabled}
            onCheckedChange={(checked) => selectInverted(checked === true)}
          />
          <label htmlFor={invertId} className="cursor-pointer text-sm font-normal text-foreground">
            Invert mask
          </label>
        </span>
        <span className="text-xs font-normal text-muted-foreground">
          {currentInverted ? "Masked area becomes the keep area" : "Painted area is regenerated"}
        </span>
      </div>

      <Progress value={clampedCoverage} className="mt-4 gap-2">
        <ProgressLabel className="font-dotmatrix text-xs text-muted-foreground">
          COVERAGE
        </ProgressLabel>
        <ProgressValue className="font-dotmatrix text-xs text-muted-foreground" />
      </Progress>
    </div>
  )
}

export { MaskEditor }
