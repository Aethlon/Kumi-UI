import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { RulerIcon as Ruler } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { sizeMeterVariants, type SizeMeterVariantProps } from "./size-meter.variants"

export interface SizeMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Current size, in the same unit as `budget`. */
  size: number
  /** Size budget (meter maximum). */
  budget: number
  /** Unit suffix, e.g. "KB". Defaults to "KB". */
  unit?: string
  /** Percentage at which the bar turns amber. Defaults to 80. */
  warningAt?: number
}

function SizeMeter({
  label = "Bundle size",
  size: rawSize,
  budget: rawBudget,
  unit = "KB",
  warningAt = 80,
  variant,
  className,
  ...props
}: SizeMeterProps & SizeMeterVariantProps) {
  const safeBudget = Math.max(0, rawBudget)
  const safeSize = Math.max(0, rawSize)
  const clamped = Math.min(safeSize, safeBudget)
  const percent = safeBudget > 0 ? Math.round((clamped / safeBudget) * 100) : 0
  const over = safeSize > safeBudget && safeBudget > 0
  const tone = over ? "rose" : percent >= warningAt ? "amber" : "brand"
  const fill =
    tone === "rose" ? "bg-rx-rose" : tone === "amber" ? "bg-rx-amber" : "bg-brand"
  const fmt = (value: number) => `${value.toLocaleString("en-US")} ${unit}`
  const remaining = safeBudget - safeSize
  const tick = Math.min(100, Math.max(0, warningAt))

  // Animate the fill once on mount (300ms tween); reduced motion collapses
  // the transition globally, so the final value simply lands instantly.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div
      data-slot="size-meter"
      data-tone={tone}
      className={cn(sizeMeterVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Ruler size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {fmt(safeSize)}<span className="text-muted-foreground/60"> / </span>{fmt(safeBudget)}
        </p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={mounted ? clamped : 0}
        min={0}
        max={Math.max(safeBudget, 1)}
        aria-label={label}
        aria-valuetext={`${fmt(safeSize)} of ${fmt(safeBudget)} budget (${percent}%)`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(fill, "duration-300 transition-[width,background-color] ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden")}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
            style={{ left: `${tick}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs tabular-nums text-foreground">{percent}% OF BUDGET</p>
        {over ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-rx-rose tabular-nums">OVER BY {fmt(Math.abs(remaining))}</p>
        ) : (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">{fmt(Math.max(0, remaining))} LEFT</p>
        )}
      </div>
    </div>
  )
}

export { SizeMeter }
