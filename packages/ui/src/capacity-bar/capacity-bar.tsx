import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { LayersIcon as Stack } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressTrack } from "../progress/progress"
export const capacityBarVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CapacityBarVariantProps = VariantProps<typeof capacityBarVariants>

const FILL_TONE = {
  brand: "bg-brand",
  foreground: "bg-foreground",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/50",
} as const

type MeterTone = keyof typeof FILL_TONE


export type CapacityBarSegmentTone =
  | "brand"
  | "sky"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "muted"

export interface CapacityBarSegment {
  /** Segment name shown in the legend. */
  label: string
  /** Segment amount, in the same unit as `capacity`. */
  value: number
  /** Segment fill tone. Defaults to "brand". */
  tone?: CapacityBarSegmentTone
}

export interface CapacityBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  label?: string
  /** Total capacity (meter maximum). */
  capacity: number
  /** Allocated segments; the remainder up to `capacity` reads as free. */
  segments: CapacityBarSegment[]
}
const SEGMENT_TONE: Record<string, MeterTone> = {
  brand: "brand",
  sky: "sky",
  violet: "violet",
  emerald: "emerald",
  amber: "amber",
  rose: "rose",
  muted: "muted",
}

function CapacityBar({
  label = "Capacity",
  capacity,
  segments,
  variant,
  size,
  className,
  ...props
}: CapacityBarProps & CapacityBarVariantProps) {
  const safeCapacity = Math.max(0, capacity)
  const usedTotal = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0)
  const clampedUsed = Math.min(usedTotal, safeCapacity)
  const percent = safeCapacity > 0 ? Math.round((clampedUsed / safeCapacity) * 100) : 0
  const free = Math.max(0, safeCapacity - clampedUsed)
  const fmt = (n: number) => n.toLocaleString("en-US")
  const meterValue = clampedUsed
  const meterMax = Math.max(safeCapacity, 1)
  const meterLabel = label
  const meterValueText = `${fmt(clampedUsed)} of ${fmt(safeCapacity)} capacity used (${percent}%), ${fmt(free)} free`

  return (
    <div
      data-slot="capacity-bar"
      data-tone={percent >= 100 ? "rose" : "brand"}
      className={cn(capacityBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Stack size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {percent}% USED
        </p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={meterValue}
        min={0}
        max={meterMax}
        aria-label={meterLabel}
        aria-valuetext={meterValueText}
        className="w-full"
      >
        <ProgressTrack className="h-2.5 gap-0.5 overflow-hidden">
          {segments.map((segment, index) => (
            <span
              key={`${segment.label}-${index}`}
              aria-hidden
              className={cn("h-full shrink-0 transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none", FILL_TONE[SEGMENT_TONE[segment.tone ?? "brand"] ?? "brand"])}
              style={{
                width: safeCapacity > 0 ? `${Math.min(100, (Math.max(0, segment.value) / safeCapacity) * 100)}%` : "0%",
                transitionDelay: `${Math.min(index * 40, 240)}ms`,
              }}
            />
          ))}
          {free > 0 ? (
            <span aria-hidden className="h-full flex-1 bg-muted-foreground/15" />
          ) : null}
        </ProgressTrack>
      </ProgressPrimitive.Root>
      {segments.length > 0 ? (
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {segments.map((segment, index) => (
            <li key={`legend-${segment.label}-${index}`} className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <span aria-hidden className={cn("size-2 shrink-0 rounded-full", FILL_TONE[SEGMENT_TONE[segment.tone ?? "brand"] ?? "brand"])} />
              <span>{segment.label}</span>
              <span className="font-dotmatrix tabular-nums text-foreground">{fmt(Math.max(0, segment.value))}</span>
            </li>
          ))}
          <li className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-muted-foreground/25" />
            <span>Free</span>
            <span className="font-dotmatrix tabular-nums text-foreground">{fmt(free)}</span>
          </li>
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No capacity allocated yet.</p>
      )}
    </div>
  )
}
export { CapacityBar }
