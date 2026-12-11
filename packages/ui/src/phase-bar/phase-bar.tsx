"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { phaseBarVariants, type PhaseBarVariantProps } from "./phase-bar.variants"
import type { PhaseBarProps, PhaseItem, PhaseStatus } from "./phase-bar.types"

const STATUS_LABEL: Record<PhaseStatus, string> = {
  complete: "Complete",
  current: "Current phase",
  upcoming: "Upcoming",
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function resolvePhase(item: PhaseItem, index: number, currentIndex: number | undefined) {
  const status: PhaseStatus =
    item.status ??
    (currentIndex === undefined
      ? "upcoming"
      : index < currentIndex
        ? "complete"
        : index === currentIndex
          ? "current"
          : "upcoming")
  const progress = clamp(
    item.progress ?? (status === "complete" ? 100 : status === "current" ? 50 : 0),
    0,
    100,
  )
  return { item, index, status, progress }
}

/*
 * Phase bar - equal segments, each filled to its own progress, with the
 * active phase marked `aria-current="step"`. Segments are buttons; the
 * selected phase repeats as a text detail line with status badge and an
 * overall progress bar, so progress never reads from fill width alone.
 */
function PhaseBar({
  className,
  variant,
  size,
  phases,
  label = "Phases",
  currentIndex,
  selectedId,
  onSelect,
  ...props
}: PhaseBarProps & PhaseBarVariantProps) {
  const resolved = phases.map((item, index) => resolvePhase(item, index, currentIndex))
  const overall =
    resolved.length > 0
      ? Math.round(resolved.reduce((sum, entry) => sum + entry.progress, 0) / resolved.length)
      : 0
  const current = resolved.find((entry) => entry.status === "current") ?? resolved[0]

  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  /* Mount reveal: fills grow from zero once, staggered by segment (<=250ms)
     and then track value changes with the same eased width tween. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])
  const activeId = selectedId ?? internalSelected ?? current?.item.id
  const selected = resolved.find((entry) => entry.item.id === activeId) ?? current

  const summary =
    phases.length === 0
      ? `${label}. No phases yet.`
      : `${label}. Overall ${overall}% complete.${current ? ` Current phase: ${current.item.label}.` : ""}`

  return (
    <div
      data-slot="phase-bar"
      role="figure"
      aria-label={summary}
      className={cn(phaseBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        {current ? (
          <Badge variant="outline" className="h-5 gap-1.5 rounded-full px-2 py-0">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            <span className="text-micro leading-none">{current.item.label}</span>
            <span className="font-dotmatrix text-[0.65rem] leading-none text-foreground tabular-nums">
              {current.progress}%
            </span>
          </Badge>
        ) : null}
      </div>

      {phases.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No phases yet.</p>
      ) : (
        <>
          <div className="flex min-w-0 gap-1" role="group" aria-label={`${label} segments`}>
            {resolved.map(({ item, index, status, progress }) => {
              const isSelected = selected?.item.id === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={status === "current" ? "step" : undefined}
                  aria-pressed={isSelected}
                  aria-label={`${item.label}, ${STATUS_LABEL[status].toLowerCase()}, ${progress}% complete`}
                  onClick={() => {
                    setInternalSelected(item.id)
                    onSelect?.(item, index)
                  }}
                  className={cn(
                    "relative h-11 min-w-0 flex-1 overflow-hidden rounded-lg border border-border/35 bg-muted/40 outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                    isSelected && "ring-2 ring-brand/60 ring-inset",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-0 left-0 transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      status === "complete" && "bg-brand",
                      status === "current" && "bg-brand/55",
                      status === "upcoming" && "bg-transparent",
                    )}
                    style={{
                      width: mounted ? `${progress}%` : "0%",
                      transitionDelay: `${Math.min(index * 40, 160)}ms`,
                    }}
                  />
                  <span
                    className={cn(
                      "relative z-10 block truncate px-1.5 text-center text-xs font-normal",
                      progress >= 55 ? "text-brand-foreground" : "text-foreground",
                      status === "upcoming" && "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "relative z-10 mt-0.5 block text-center font-dotmatrix text-[0.6rem] tabular-nums",
                      progress >= 55 ? "text-brand-foreground/85" : "text-muted-foreground",
                    )}
                  >
                    {progress}%
                  </span>
                </button>
              )
            })}
          </div>

          {selected ? (
            <div
              key={selected.item.id}
              data-selected-phase={selected.item.id}
              aria-live="polite"
              className="s02-pop-in flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border/35 bg-muted/30 px-3 py-2"
            >
              <span className="text-sm font-normal text-foreground">{selected.item.label}</span>
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {selected.progress}%
              </span>
              <Badge
                variant={selected.status === "current" ? "default" : "outline"}
                className="h-5 rounded-full px-2 py-0"
              >
                <span className="text-micro leading-none">{STATUS_LABEL[selected.status]}</span>
              </Badge>
              {selected.item.detail ? (
                <span className="basis-full text-xs font-normal text-muted-foreground sm:basis-auto">
                  {selected.item.detail}
                </span>
              ) : null}
            </div>
          ) : null}

          <Progress value={overall} aria-label={`${label}: ${overall}% complete overall`}>
            <span className="text-xs font-normal text-muted-foreground">Overall complete</span>
            <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {overall}%
            </span>
          </Progress>
        </>
      )}
    </div>
  )
}

export { PhaseBar }
