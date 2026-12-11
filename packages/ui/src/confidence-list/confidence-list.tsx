import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { GaugeIcon as Gauge } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

// oxlint-disable-next-line react/only-export-components -- the cva map is part of the public contract; the variants module re-exports it from here.
export const confidenceListVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ConfidenceListVariantProps = VariantProps<typeof confidenceListVariants>

export interface ConfidenceItem {
  id?: string
  label: string
  confidence: number
  detail?: string
}

export interface ConfidenceListProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  items?: ConfidenceItem[]
}

function bandFor(confidence: number) {
  if (confidence >= 80) return { label: "High", className: "border-border/35 bg-muted/50 text-rx-emerald", fill: "bg-rx-emerald" }
  if (confidence >= 50) return { label: "Moderate", className: "border-border/35 bg-muted/50 text-rx-amber", fill: "bg-rx-amber" }
  return { label: "Low", className: "border-border/35 bg-muted/50 text-rx-rose", fill: "bg-rx-rose" }
}

function ConfidenceList({
  title = "Confidence",
  items = [],
  variant,
  size,
  className,
  ...props
}: ConfidenceListProps & ConfidenceListVariantProps) {
  return (
    <div
      data-slot="confidence-list"
      className={cn(confidenceListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {items.length} items
        </span>
      </div>

      {items.length === 0 ? (
        <p className="font-normal text-muted-foreground">No scored items yet.</p>
      ) : (
        <ul className="s02-list-in grid gap-3">
          {items.map((item, index) => {
            const clamped = Math.min(100, Math.max(0, item.confidence))
            const band = bandFor(clamped)
            return (
              <li
                key={item.id ?? item.label}
                data-slot="confidence-item"
                data-band={band.label.toLowerCase()}
                className="grid gap-1.5 border-b border-border/35 pb-3 last:border-b-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-normal text-foreground">{item.label}</span>
                    {item.detail ? (
                      <span className="block truncate text-xs font-normal text-muted-foreground">{item.detail}</span>
                    ) : null}
                  </span>
                  <Badge key={band.label} variant="outline" className={cn("s02-overlay-in", band.className)}>
                    {band.label}
                  </Badge>
                  <span className="font-dotmatrix text-xs tabular-nums text-foreground">
                    {Math.round(clamped)}%
                  </span>
                </div>
                <ProgressPrimitive.Root
                  role="meter"
                  value={clamped}
                  min={0}
                  max={100}
                  aria-label={`${item.label} confidence`}
                  aria-valuetext={`${item.label} confidence ${Math.round(clamped)} percent, ${band.label}`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
                      className={cn("motion-reduce:transition-none [&>span]:hidden", band.fill)}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { ConfidenceList }
