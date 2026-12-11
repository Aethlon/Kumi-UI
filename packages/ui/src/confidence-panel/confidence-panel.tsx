import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CrosshairIcon as Crosshair } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

// oxlint-disable-next-line react/only-export-components -- the cva map is part of the public contract; the variants module re-exports it from here.
export const confidencePanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ConfidencePanelVariantProps = VariantProps<typeof confidencePanelVariants>

export interface ConfidenceSlice {
  label: string
  value: number
  count?: number
}

export interface ConfidencePanelProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  items?: ConfidenceSlice[]
}

function ConfidencePanel({
  title = "Confidence",
  items = [],
  variant,
  size,
  className,
  ...props
}: ConfidencePanelProps & ConfidencePanelVariantProps) {
  const topValue = items.length ? Math.max(...items.map((item) => item.value)) : 0
  const totalCount = items.reduce((sum, item) => sum + (item.count ?? 0), 0)

  return (
    <div
      data-slot="confidence-panel"
      className={cn(confidencePanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Crosshair size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {items.length} classes
        </span>
      </div>

      {items.length === 0 ? (
        <p className="font-normal text-muted-foreground">No confidence distribution yet.</p>
      ) : (
        <ul className="s02-list-in grid gap-3">
          {items.map((item, index) => {
            const clamped = Math.min(100, Math.max(0, item.value))
            const isTop = clamped === topValue && topValue > 0
            return (
              <li key={item.label} data-slot="confidence-slice" className="grid gap-1.5">
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-normal text-foreground">{item.label}</span>
                    {isTop ? (
                      <Badge variant="outline" className="s02-overlay-in border-border/35 bg-muted/50 text-muted-foreground">
                        Top
                      </Badge>
                    ) : null}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-foreground">
                    {Math.round(clamped)}%
                    {item.count !== undefined ? (
                      <span className="text-muted-foreground"> ({item.count})</span>
                    ) : null}
                  </span>
                </div>
                <ProgressPrimitive.Root
                  role="meter"
                  value={clamped}
                  min={0}
                  max={100}
                  aria-label={`${item.label} confidence`}
                  aria-valuetext={`${item.label} ${Math.round(clamped)} percent`}
                  className="w-full"
                >
                  <ProgressTrack className="h-2">
                    <ProgressIndicator
                      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
                      className={cn(
                        "motion-reduce:transition-none [&>span]:hidden",
                        isTop ? "bg-brand" : "bg-muted-foreground/60",
                      )}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
              </li>
            )
          })}
        </ul>
      )}

      <p className="border-t border-border/35 pt-3 font-dotmatrix text-xs tabular-nums text-muted-foreground">
        {totalCount > 0 ? `${totalCount} scored` : "Awaiting scores"}
      </p>
    </div>
  )
}

export { ConfidencePanel }
