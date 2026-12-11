import * as React from "react"
import {
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
  CropIcon as Crop,
  EraserIcon as Eraser,
  SearchIcon as MagnifyingGlass,
  ScissorsIcon as Scissors,
  TrashIcon as Trash,
  WaveformIcon as Waveform,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { waveformEditorVariants, type WaveformEditorVariantProps } from "./waveform-editor.variants"
import type {
  WaveformEditorAction,
  WaveformEditorProps,
  WaveformEditorSelection,
} from "./waveform-editor.types"

/* Deterministic fallback clip: quiet head and tail, a dip in the middle,
   so Trim and Delete silence have something real to remove. */
const DEFAULT_DATA: number[] = [
  0.04, 0.05, 0.06, 0.1, 0.34, 0.58, 0.42, 0.76, 0.9, 0.52, 0.66, 0.38, 0.82,
  0.95, 0.6, 0.44, 0.7, 0.88, 0.5, 0.36, 0.64, 0.8, 0.55, 0.28, 0.08, 0.06,
  0.07, 0.09, 0.46, 0.72, 0.92, 0.58, 0.4, 0.78, 0.86, 0.62, 0.48, 0.7, 0.9,
  0.54, 0.38, 0.68, 0.84, 0.56, 0.1, 0.06, 0.05, 0.04,
]

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function roundTime(value: number) {
  return Math.round(value * 1000) / 1000
}

function normalizeData(data: readonly number[] | undefined): number[] {
  if (!data || data.length === 0) return [...DEFAULT_DATA]
  return data.map((value) => clamp(Number.isFinite(value) ? value : 0, 0, 1))
}

/** `00:03.0` — the dotmatrix readout form for a time in seconds. */
function formatTime(seconds: number) {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0)
  const minutes = Math.floor(safe / 60)
  const rest = safe - minutes * 60
  return `${String(minutes).padStart(2, "0")}:${rest.toFixed(1).padStart(4, "0")}`
}

function normalizeSelection(
  selection: WaveformEditorSelection | null | undefined,
  duration: number,
  secondsPerBar: number,
): WaveformEditorSelection | null {
  if (!selection || duration <= 0) return null
  const step = Math.max(secondsPerBar, 0.01)
  const start = roundTime(clamp(selection.start, 0, Math.max(0, duration - step)))
  const end = roundTime(clamp(selection.end, start + step, duration))
  if (end <= start) return null
  return { start, end }
}

function timeFromRatio(ratio: number, duration: number, secondsPerBar: number) {
  const step = Math.max(secondsPerBar, 0.01)
  return roundTime(clamp(Math.round((clamp(ratio, 0, 1) * duration) / step) * step, 0, duration))
}

function WaveformEditor({
  data,
  duration = 12,
  title = "Waveform editor",
  hint = "Drag across the waveform to select a region, or use the nudge buttons.",
  silenceThreshold = 0.12,
  selection,
  defaultSelection,
  onSelectionChange,
  zoomed,
  defaultZoomed = false,
  onZoomChange,
  defaultZoomLevel = 1.75,
  nudgeStep,
  onAction,
  onTrim,
  onCrop,
  onDeleteSilence,
  disabled = false,
  className,
  variant,
  size,
  ...props
}: WaveformEditorProps & WaveformEditorVariantProps) {
  const safeDuration = duration > 0 && Number.isFinite(duration) ? duration : 12
  const threshold = clamp(silenceThreshold, 0, 1)

  const [bars, setBars] = React.useState<number[]>(() => normalizeData(data))
  const [secondsPerBar, setSecondsPerBar] = React.useState(() => {
    const initial = normalizeData(data)
    return safeDuration / initial.length
  })
  const [internalSelection, setInternalSelection] =
    React.useState<WaveformEditorSelection | null>(() => {
      const initial = normalizeData(data)
      const perBar = safeDuration / initial.length
      return normalizeSelection(
        defaultSelection ?? { start: safeDuration * 0.22, end: safeDuration * 0.58 },
        safeDuration,
        perBar,
      )
    })
  const [internalZoomed, setInternalZoomed] = React.useState(defaultZoomed)
  const [zoomLevel, setZoomLevel] = React.useState(() => clamp(defaultZoomLevel, 1, 3))
  const [lastAction, setLastAction] = React.useState<string | null>(null)
  const dragStartRef = React.useRef<number | null>(null)
  /* Initial selection only: read through a ref so a fresh clip resets to
     the original default without making edits depend on the prop object. */
  const defaultSelectionRef = React.useRef(defaultSelection)
  const hintId = React.useId()
  const zoomLevelId = React.useId()

  /* A fresh clip from the parent replaces the working bars and selection.
     Edit actions below only slice the internal copy, so they never rerun
     this effect (the `data` reference is unchanged by an edit). */
  React.useEffect(() => {
    const next = normalizeData(data)
    const perBar = safeDuration / next.length
    setBars(next)
    setSecondsPerBar(perBar)
    setInternalSelection(
      normalizeSelection(
        defaultSelectionRef.current ?? {
          start: safeDuration * 0.22,
          end: safeDuration * 0.58,
        },
        safeDuration,
        perBar,
      ),
    )
    setLastAction(null)
  }, [data, safeDuration])

  const liveDuration = roundTime(bars.length * secondsPerBar)
  const effectiveSelection = normalizeSelection(
    selection !== undefined ? selection : internalSelection,
    liveDuration,
    secondsPerBar,
  )
  const isZoomed = zoomed ?? internalZoomed
  const step = nudgeStep && nudgeStep > 0 ? nudgeStep : Math.max(secondsPerBar * 2, 0.1)
  const maxAmplitude = Math.max(...bars, 0.01)

  const firstAudible = bars.findIndex((value) => value >= threshold)
  const lastAudible =
    firstAudible === -1 ? -1 : bars.length - 1 - [...bars].reverse().findIndex((value) => value >= threshold)
  const canTrim = firstAudible > 0 || (lastAudible >= 0 && lastAudible < bars.length - 1)
  const hasSilence = bars.some((value) => value < threshold)

  function commitSelection(
    next: WaveformEditorSelection | null,
    forDuration: number = liveDuration,
  ) {
    const normalized = normalizeSelection(next, forDuration, secondsPerBar)
    setInternalSelection(normalized)
    onSelectionChange?.(normalized)
    return normalized
  }

  function reportAction(
    action: WaveformEditorAction,
    nextBars: number[],
    nextSelection: WaveformEditorSelection | null,
    message: string,
  ) {
    setBars(nextBars)
    setLastAction(message)
    onAction?.(action, nextSelection, nextBars)
    if (action === "trim") onTrim?.(nextSelection, nextBars)
    if (action === "crop") onCrop?.(nextSelection, nextBars)
    if (action === "delete-silence") onDeleteSilence?.(nextSelection, nextBars)
  }

  function selectedIndices() {
    if (!effectiveSelection || bars.length === 0) return null
    const start = clamp(Math.round(effectiveSelection.start / secondsPerBar), 0, bars.length)
    const end = clamp(Math.round(effectiveSelection.end / secondsPerBar), start, bars.length)
    return { start, end }
  }

  /* --- Pointer drag ---------------------------------------------------- */
  function ratioFromEvent(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = rect.width || 480
    return clamp((event.clientX - rect.left) / width, 0, 1)
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled || bars.length === 0) return
    event.preventDefault()
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* Pointer capture is best-effort (jsdom and older engines). */
    }
    const ratio = ratioFromEvent(event)
    dragStartRef.current = ratio
    const at = timeFromRatio(ratio, liveDuration, secondsPerBar)
    commitSelection({ start: at, end: Math.min(liveDuration, at + secondsPerBar) })
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled || dragStartRef.current === null) return
    const from = timeFromRatio(dragStartRef.current, liveDuration, secondsPerBar)
    const to = timeFromRatio(ratioFromEvent(event), liveDuration, secondsPerBar)
    commitSelection({
      start: Math.min(from, to),
      end: Math.max(from, to) || Math.min(liveDuration, from + secondsPerBar),
    })
  }

  function stopDrag() {
    dragStartRef.current = null
  }

  /* --- Keyboard fallback on the track itself --------------------------- */
  function handleTrackKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled || bars.length === 0) return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    const direction = event.key === "ArrowRight" ? 1 : -1
    if (!effectiveSelection) {
      if (direction > 0) {
        commitSelection({
          start: liveDuration * 0.3,
          end: liveDuration * 0.6,
        })
      }
      return
    }
    if (event.shiftKey) {
      commitSelection({
        start: effectiveSelection.start,
        end: effectiveSelection.end + direction * step,
      })
    } else {
      commitSelection({
        start: effectiveSelection.start + direction * step,
        end: effectiveSelection.end + direction * step,
      })
    }
  }

  /* --- Nudge buttons ---------------------------------------------------- */
  function nudge(edge: "start" | "end", direction: 1 | -1) {
    if (!effectiveSelection) return
    if (edge === "start") {
      commitSelection({
        start: effectiveSelection.start + direction * step,
        end: effectiveSelection.end,
      })
    } else {
      commitSelection({
        start: effectiveSelection.start,
        end: effectiveSelection.end + direction * step,
      })
    }
  }

  /* --- Edit actions ----------------------------------------------------- */
  function trimEnds() {
    if (disabled || !canTrim || firstAudible === -1) return
    const nextBars = bars.slice(firstAudible, lastAudible + 1)
    const nextDuration = roundTime(nextBars.length * secondsPerBar)
    const shift = firstAudible * secondsPerBar
    const nextSelection = effectiveSelection
      ? normalizeSelection(
          {
            start: clamp(effectiveSelection.start - shift, 0, nextDuration),
            end: clamp(effectiveSelection.end - shift, 0, nextDuration),
          },
          nextDuration,
          secondsPerBar,
        )
      : null
    const committed = commitSelection(nextSelection, nextDuration)
    reportAction(
      "trim",
      nextBars,
      committed,
      `Trimmed silent ends · ${nextBars.length} bars · ${formatTime(nextDuration)} left`,
    )
  }

  function cropToSelection() {
    const indices = selectedIndices()
    if (disabled || !indices || indices.end <= indices.start) return
    const nextBars = bars.slice(indices.start, indices.end)
    const nextDuration = roundTime(nextBars.length * secondsPerBar)
    const nextSelection = normalizeSelection(
      { start: 0, end: nextDuration },
      nextDuration,
      secondsPerBar,
    )
    const committed = commitSelection(nextSelection, nextDuration)
    reportAction(
      "crop",
      nextBars,
      committed,
      `Cropped to selection · ${nextBars.length} bars · ${formatTime(nextDuration)} left`,
    )
  }

  function deleteSilence() {
    if (disabled || !hasSilence) return
    const indices = selectedIndices()
    const keptBefore = (index: number) =>
      bars.slice(0, index).filter((value) => value >= threshold).length
    const nextBars = bars.filter((value) => value >= threshold)
    const nextDuration = roundTime(nextBars.length * secondsPerBar)
    const nextSelection =
      indices && indices.end > indices.start
        ? normalizeSelection(
            {
              start: keptBefore(indices.start) * secondsPerBar,
              end: keptBefore(indices.end) * secondsPerBar,
            },
            nextDuration,
            secondsPerBar,
          )
        : null
    const committed = commitSelection(nextSelection, nextDuration)
    reportAction(
      "delete-silence",
      nextBars,
      committed,
      `Deleted silence · ${nextBars.length} bars · ${formatTime(nextDuration)} left`,
    )
  }

  function deleteSelection() {
    const indices = selectedIndices()
    if (disabled || !indices || indices.end <= indices.start) return
    const nextBars = [...bars.slice(0, indices.start), ...bars.slice(indices.end)]
    const nextDuration = roundTime(nextBars.length * secondsPerBar)
    const committed = commitSelection(null, nextDuration)
    reportAction(
      "delete-selection",
      nextBars,
      committed,
      `Deleted selection · ${nextBars.length} bars · ${formatTime(nextDuration)} left`,
    )
  }

  function clearSelection() {
    if (disabled) return
    const committed = commitSelection(null)
    reportAction("clear-selection", bars, committed, "Selection cleared")
  }

  function handleZoomChange(next: boolean) {
    if (zoomed === undefined) setInternalZoomed(next)
    onZoomChange?.(next)
  }

  const selStartPct = effectiveSelection ? (effectiveSelection.start / liveDuration) * 100 : 0
  const selWidthPct = effectiveSelection
    ? ((effectiveSelection.end - effectiveSelection.start) / liveDuration) * 100
    : 0
  const trackHeight =
    size === "sm" ? "h-16" : size === "lg" ? "h-24" : "h-20"

  return (
    <div
      data-slot="waveform-editor"
      className={cn(waveformEditorVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <Waveform size={16} weight="light" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-normal text-foreground">{title}</span>
            <span id={hintId} className="block text-xs font-normal text-muted-foreground">
              {hint}
            </span>
          </span>
        </div>
        <span className="flex shrink-0 flex-wrap items-center gap-1.5">
          <Badge variant="outline" className="font-dotmatrix">
            {bars.length} {bars.length === 1 ? "BAR" : "BARS"}
          </Badge>
          {effectiveSelection ? (
            <Badge className="bg-brand font-dotmatrix text-brand-foreground">SELECTED</Badge>
          ) : null}
        </span>
      </div>

      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-border/35 bg-muted/40">
        <div
          data-slot="waveform-editor-track"
          className="w-full transition-[min-width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ minWidth: isZoomed ? `${zoomLevel * 100}%` : "100%" }}
        >
          <div
            data-slot="waveform-editor-surface"
            role="group"
            aria-label={`${title}. Drag to select a region, or use the nudge buttons. Arrow keys move the selection, Shift plus arrow keys resize it.`}
            aria-describedby={hintId}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? undefined : 0}
            className={cn(
              "relative flex touch-none items-center gap-[2px] px-2 select-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              trackHeight,
              disabled ? "cursor-not-allowed opacity-60" : "cursor-ew-resize",
            )}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            onKeyDown={handleTrackKeyDown}
          >
            {bars.length === 0 ? (
              <span className="mx-auto text-sm font-normal text-muted-foreground">No audio</span>
            ) : (
              <>
                {bars.map((value, index) => {
                  const barStart = index * secondsPerBar
                  const inSelection =
                    effectiveSelection !== null &&
                    barStart >= effectiveSelection.start - secondsPerBar / 2 &&
                    barStart < effectiveSelection.end - secondsPerBar / 2
                  return (
                    <span
                      key={index}
                      data-slot="waveform-editor-bar"
                      data-selected={inSelection || undefined}
                      aria-hidden
                      className={cn(
                        "w-1 flex-1 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-safe:s02-overlay-in motion-reduce:transition-none",
                        inSelection ? "bg-brand" : "bg-muted-foreground/45",
                      )}
                      style={{
                        height: `${Math.max(8, (value / maxAmplitude) * 100)}%`,
                        animationDelay: `${Math.min(index * 12, 240)}ms`,
                      }}
                    />
                  )
                })}
                {effectiveSelection ? (
                  <span
                    data-slot="waveform-editor-selection"
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 border-x border-brand bg-brand/10 transition-[left,width] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    style={{ left: `${selStartPct}%`, width: `${selWidthPct}%` }}
                  />
                ) : null}
              </>
            )}
          </div>
          <div
            aria-hidden
            className="flex items-center justify-between px-2 pt-1.5 pb-2 font-dotmatrix text-xs text-muted-foreground"
          >
            <span>{formatTime(0)}</span>
            <span>{formatTime(liveDuration / 2)}</span>
            <span>{formatTime(liveDuration)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="flex items-center gap-2">
          <Switch
            checked={isZoomed}
            disabled={disabled}
            onCheckedChange={handleZoomChange}
            aria-label="Zoom waveform"
          />
          <span className="inline-flex items-center gap-1 text-sm font-normal text-foreground">
            <MagnifyingGlass size={16} weight="light" aria-hidden />
            Zoom
          </span>
        </span>
        <span className="flex min-w-36 flex-1 items-center gap-2">
          <span id={zoomLevelId} className="shrink-0 text-xs font-normal text-muted-foreground">
            Zoom level
          </span>
          <Slider
            value={[zoomLevel]}
            min={1}
            max={3}
            step={0.25}
            disabled={disabled || !isZoomed}
            aria-labelledby={zoomLevelId}
            onValueChange={(value) => {
              const next = Array.isArray(value) ? value[0] : value
              if (typeof next === "number") setZoomLevel(clamp(next, 1, 3))
            }}
          />
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            {zoomLevel.toFixed(2)}×
          </span>
        </span>
        <span
          data-slot="waveform-editor-readout"
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground"
        >
          {effectiveSelection
            ? `IN ${formatTime(effectiveSelection.start)} · OUT ${formatTime(effectiveSelection.end)} · ${formatTime(
                effectiveSelection.end - effectiveSelection.start,
              )}`
            : `NO SELECTION · ${formatTime(liveDuration)} TOTAL`}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-normal text-muted-foreground">Nudge</span>
        <span className="flex items-center gap-1">
          <span className="font-dotmatrix text-xs text-muted-foreground">IN</span>
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            disabled={disabled || !effectiveSelection}
            aria-label="Nudge in point earlier"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            onClick={() => nudge("start", -1)}
          >
            <CaretLeft size={16} weight="light" aria-hidden />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            disabled={disabled || !effectiveSelection}
            aria-label="Nudge in point later"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            onClick={() => nudge("start", 1)}
          >
            <CaretRight size={16} weight="light" aria-hidden />
          </Button>
        </span>
        <span className="flex items-center gap-1">
          <span className="font-dotmatrix text-xs text-muted-foreground">OUT</span>
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            disabled={disabled || !effectiveSelection}
            aria-label="Nudge out point earlier"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            onClick={() => nudge("end", -1)}
          >
            <CaretLeft size={16} weight="light" aria-hidden />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            disabled={disabled || !effectiveSelection}
            aria-label="Nudge out point later"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            onClick={() => nudge("end", 1)}
          >
            <CaretRight size={16} weight="light" aria-hidden />
          </Button>
        </span>
        <span aria-hidden className="mx-1 hidden h-5 w-px bg-border/35 sm:block" />
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled || !canTrim}
          onClick={trimEnds}
          aria-label="Trim silent ends"
          className="min-h-11 sm:min-h-9"
        >
          <Scissors size={16} weight="light" aria-hidden />
          Trim ends
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled || !effectiveSelection}
          onClick={cropToSelection}
          aria-label="Crop to selection"
          className="min-h-11 sm:min-h-9"
        >
          <Crop size={16} weight="light" aria-hidden />
          Crop
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled || !hasSilence}
          onClick={deleteSilence}
          aria-label="Delete silence"
          className="min-h-11 sm:min-h-9"
        >
          <Eraser size={16} weight="light" aria-hidden />
          Delete silence
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={disabled || !effectiveSelection}
          onClick={deleteSelection}
          aria-label="Delete selection"
          className="min-h-11 sm:min-h-9"
        >
          <Trash size={16} weight="light" aria-hidden />
          Delete
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={disabled || !effectiveSelection}
          onClick={clearSelection}
          aria-label="Clear selection"
          className="min-h-11 sm:min-h-9"
        >
          <X size={16} weight="light" aria-hidden />
          Clear
        </Button>
      </div>

      {lastAction ? (
        <p
          key={lastAction}
          className="s02-overlay-in mt-2 text-xs font-normal text-muted-foreground"
          aria-live="polite"
        >
          {lastAction}
        </p>
      ) : null}
    </div>
  )
}

export { WaveformEditor }
