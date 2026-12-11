import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { GlobeIcon as Globe } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const exposureCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ExposureCardVariantProps = VariantProps<typeof exposureCardVariants>

export interface ExposureBreakdownItem {
  label: string
  count: number
}

export interface ExposureCardProps extends HTMLAttributes<HTMLDivElement> {
  label?: string
  exposedAssets: number
  totalAssets?: number
  surface?: string
  breakdown?: ExposureBreakdownItem[]
}

function levelFor(percent: number) {
  if (percent >= 25) return { label: "High", className: "border-border/35 bg-muted/50 text-rx-rose", fill: "bg-rx-rose" }
  if (percent >= 10) return { label: "Moderate", className: "border-border/35 bg-muted/50 text-rx-amber", fill: "bg-rx-amber" }
  return { label: "Low", className: "border-border/35 bg-muted/50 text-rx-emerald", fill: "bg-rx-emerald" }
}

function ExposureCard({
  label = "Exposure",
  exposedAssets,
  totalAssets,
  surface,
  breakdown,
  variant,
  size,
  className,
  ...props
}: ExposureCardProps & ExposureCardVariantProps) {
  const exposed = Math.max(0, Math.round(exposedAssets))
  const total = totalAssets !== undefined ? Math.max(exposed, Math.round(totalAssets)) : undefined
  const percent = total && total > 0 ? Math.min(100, (exposed / total) * 100) : 0
  const level = levelFor(percent)

  return (
    <div
      data-slot="exposure-card"
      data-level={level.label.toLowerCase()}
      className={cn(exposureCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Globe size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <Badge variant="outline" className={level.className}>
          {level.label}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-1.5">
        <p className="font-dotmatrix text-4xl tabular-nums text-foreground">{exposed}</p>
        <p className="font-normal text-muted-foreground">
          assets exposed{total !== undefined ? ` of ${total}` : ""}
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={percent}
        min={0}
        max={100}
        aria-label={`${label} exposure`}
        aria-valuetext={`${exposed} exposed assets${total !== undefined ? ` out of ${total}` : ""}, ${level.label} exposure`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn("motion-reduce:transition-none [&>span]:hidden", level.fill)}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <p className="flex flex-wrap gap-x-3 gap-y-1 font-dotmatrix text-xs tabular-nums text-muted-foreground">
        {total !== undefined ? <span>{Math.round(percent)}% of surface</span> : null}
        {surface ? <span>{surface}</span> : null}
      </p>

      {breakdown && breakdown.length > 0 ? (
        <ul className="s02-list-in grid gap-1.5 border-t border-border/35 pt-3">
          {breakdown.map((item) => (
            <li key={item.label} className="flex min-w-0 items-center justify-between gap-3">
              <span className="min-w-0 truncate font-normal text-muted-foreground">{item.label}</span>
              <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-foreground">
                {Math.max(0, Math.round(item.count))}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { ExposureCard }
