"use client"

import * as React from "react"
import { CheckIcon as Check, FlagIcon as Flag } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { milestoneBarVariants, type MilestoneBarVariantProps } from "./milestone-bar.variants"
import type { MilestoneBarProps, MilestoneItem, MilestoneStatus } from "./milestone-bar.types"

const STATUS_META: Record<MilestoneStatus, { label: string; diamond: string }> = {
  complete: { label: "Complete", diamond: "bg-brand" },
  current: { label: "Current", diamond: "bg-brand ring-2 ring-brand/45" },
  upcoming: { label: "Upcoming", diamond: "bg-background ring-1 ring-muted-foreground/50" },
  missed: { label: "Missed", diamond: "bg-rx-rose/80" },
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function resolveStatus(item: MilestoneItem, index: number, currentIndex: number | undefined) {
  if (item.status) return item.status
  if (currentIndex !== undefined) {
    if (index < currentIndex) return "complete" as MilestoneStatus
    if (index === currentIndex) return "current" as MilestoneStatus
    return "upcoming" as MilestoneStatus
  }
  return "upcoming" as MilestoneStatus
}

/*
 * Milestone bar - diamonds on a progress track. Completed diamonds fill the
 * track to the furthest reached milestone; every diamond is a button whose
 * aria-label states label, date and status, and the selected milestone is
 * repeated as a text detail line so state never depends on colour alone.
 */
function MilestoneBar({
  className,
  variant,
  size,
  milestones,
  label = "Milestones",
  currentIndex,
  progress,
  selectedId,
  onSelect,
  ...props
}: MilestoneBarProps & MilestoneBarVariantProps) {
  const resolved = milestones.map((item, index) => {
    const status = resolveStatus(item, index, currentIndex)
    const position =
      item.position !== undefined
        ? clamp(item.position, 0, 100)
        : milestones.length > 1
          ? (index / (milestones.length - 1)) * 100
          : 50
    return { item, index, status, position }
  })

  const reached = resolved.filter((entry) => entry.status === "complete" || entry.status === "current")
  const derivedProgress =
    progress ??
    (reached.length > 0 ? Math.max(...reached.map((entry) => entry.position)) : 0)
  const overall = clamp(Math.round(derivedProgress), 0, 100)

  const firstCurrent = resolved.find((entry) => entry.status === "current") ?? resolved[resolved.length - 1]
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected ?? firstCurrent?.item.id
  const selected = resolved.find((entry) => entry.item.id === activeId) ?? firstCurrent

  const summary =
    milestones.length === 0
      ? `${label}. No milestones yet.`
      : `${label}. ${overall}% reached. ${resolved
          .map((entry) => `${entry.item.label} (${STATUS_META[entry.status].label.toLowerCase()})`)
          .join(", ")}.`

  return (
    <div
      data-slot="milestone-bar"
      role="figure"
      aria-label={summary}
      className={cn(milestoneBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {resolved.filter((entry) => entry.status === "complete").length}/{milestones.length} complete
        </span>
      </div>

      {milestones.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No milestones yet.</p>
      ) : (
        <>
          <div className="relative h-10 min-w-0">
            <span aria-hidden className="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
            <span
              aria-hidden
              className="absolute top-1/2 left-2 h-1 -translate-y-1/2 rounded-full bg-brand transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: `calc((100% - 1rem) * ${clamp(derivedProgress, 0, 100) / 100})` }}
            />
            {resolved.map(({ item, index, status, position }) => {
              const isSelected = selected?.item.id === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${item.label}, ${STATUS_META[status].label.toLowerCase()}${item.date ? `, ${item.date}` : ""}`}
                  onClick={() => {
                    setInternalSelected(item.id)
                    onSelect?.(item, index)
                  }}
                  className="group absolute top-1/2 z-10 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  style={{ left: `calc(0.5rem + (100% - 1rem) * ${position / 100})` }}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      STATUS_META[status].diamond,
                      !isSelected && "group-hover:scale-110 group-focus-visible:scale-110 group-active:scale-95",
                      isSelected && "scale-125 group-active:scale-110",
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div aria-hidden className="grid min-w-0" style={{ gridTemplateColumns: `repeat(${resolved.length}, minmax(0, 1fr))` }}>
            {resolved.map(({ item, status }, index) => (
              <span
                key={item.id}
                className={cn(
                  "truncate px-1 text-xs font-normal",
                  index === 0 && "pl-2 text-left",
                  index === resolved.length - 1 && "pr-2 text-right",
                  index !== 0 && index !== resolved.length - 1 && "text-center",
                  selected?.item.id === item.id ? "text-foreground" : "text-muted-foreground",
                  status === "complete" && "text-foreground",
                )}
              >
                {item.label}
              </span>
            ))}
          </div>

          {selected ? (
            <div
              key={selected.item.id}
              className="flex animate-[s02-fade-in_180ms_var(--ease-snappy)] flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/30 px-3 py-2 motion-reduce:animate-none"
            >
              {selected.status === "complete" ? (
                <Check size={14} weight="light" className="shrink-0 text-rx-emerald" aria-hidden />
              ) : selected.status === "current" ? (
                <Flag size={14} weight="light" className="shrink-0 text-brand" aria-hidden />
              ) : null}
              <span className="text-sm font-normal text-foreground">{selected.item.label}</span>
              {selected.item.date ? (
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {selected.item.date}
                </span>
              ) : null}
              <Badge variant="outline" className="ml-auto h-5 rounded-full px-2 py-0">
                <span className="text-micro leading-none">{STATUS_META[selected.status].label}</span>
              </Badge>
            </div>
          ) : null}

          <Progress value={overall} aria-label={`${label}: ${overall}% reached`}>
            <span className="text-xs font-normal text-muted-foreground">Progress to date</span>
            <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {overall}%
            </span>
          </Progress>
        </>
      )}
    </div>
  )
}

export { MilestoneBar }
