import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { FlameIcon as Flame } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const burnRateCardVariants = cva(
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

export type BurnRateCardVariantProps = VariantProps<typeof burnRateCardVariants>

export interface BurnRateCardProps extends React.HTMLAttributes<HTMLDivElement> {
  service?: string
  /** Fast-window burn multiple of the budget, e.g. 2.4 means 2.4×. */
  fastRate: number
  /** Slow-window burn multiple of the budget. */
  slowRate: number
  fastWindowLabel?: string
  slowWindowLabel?: string
  /** Scale maximum for both bars. */
  maxRate?: number
  /** Fast rate at/above which the status pages. */
  pageThreshold?: number
  /** Slow rate at/above which the status becomes a ticket. */
  ticketThreshold?: number
}

type BurnRateState = "page" | "ticket" | "normal"

const STATE_LABEL: Record<BurnRateState, string> = {
  page: "PAGE",
  ticket: "TICKET",
  normal: "NORMAL",
}

const STATE_CLASS: Record<BurnRateState, string> = {
  page: "text-rx-rose",
  ticket: "text-rx-amber",
  normal: "text-muted-foreground",
}

const FILL_CLASS: Record<BurnRateState, string> = {
  page: "bg-rx-rose",
  ticket: "bg-rx-amber",
  normal: "bg-brand",
}

function BurnRateCard({
  service = "API platform",
  fastRate,
  slowRate,
  fastWindowLabel = "1H",
  slowWindowLabel = "6H",
  maxRate = 4,
  pageThreshold = 2,
  ticketThreshold = 1,
  variant,
  size,
  className,
  ...props
}: BurnRateCardProps & BurnRateCardVariantProps) {
  const safeMax = maxRate > 0 ? maxRate : 4
  const fast = Math.max(0, fastRate)
  const slow = Math.max(0, slowRate)
  const state: BurnRateState = fast >= pageThreshold ? "page" : slow >= ticketThreshold ? "ticket" : "normal"

  const rows = [
    {
      key: "fast",
      label: `FAST · ${fastWindowLabel}`,
      rate: fast,
      tickAt: pageThreshold,
      tickLabel: `page threshold ${pageThreshold}×`,
    },
    {
      key: "slow",
      label: `SLOW · ${slowWindowLabel}`,
      rate: slow,
      tickAt: ticketThreshold,
      tickLabel: `ticket threshold ${ticketThreshold}×`,
    },
  ]

  return (
    <div
      data-slot="burn-rate-card"
      data-tone={state}
      className={cn(burnRateCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Flame size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{service}</span>
        </p>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATE_CLASS[state],
          )}
        >
          {STATE_LABEL[state]}
        </Badge>
      </div>

      <div className="flex flex-col gap-3">
        {rows.map((row) => {
          const tickPct = Math.min(100, Math.max(0, (row.tickAt / safeMax) * 100))
          const rowTone =
            row.key === "fast"
              ? row.rate >= pageThreshold
                ? "page"
                : "normal"
              : row.rate >= ticketThreshold
                ? "ticket"
                : "normal"
          return (
            <div key={row.key} className="flex flex-col gap-1.5">
              <div className="flex min-w-0 items-baseline justify-between gap-3">
                <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">{row.label}</p>
                <p
                  key={row.rate}
                  className="s02-overlay-in font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums"
                >
                  ×{row.rate.toFixed(2)}
                </p>
              </div>
              <ProgressPrimitive.Root
                role="meter"
                value={Math.min(safeMax, row.rate)}
                min={0}
                max={safeMax}
                aria-label={`Burn rate, ${row.label.toLowerCase()} window`}
                aria-valuetext={`${row.rate.toFixed(2)} times the error budget over ${row.label.toLowerCase()}, ${row.tickLabel}`}
                className="w-full"
              >
                <ProgressTrack className="h-2">
                  <ProgressIndicator
                    className={cn(
                      FILL_CLASS[rowTone],
                      "transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
                    )}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/80"
                    style={{ left: `${tickPct}%` }}
                  />
                </ProgressTrack>
              </ProgressPrimitive.Root>
            </div>
          )
        })}
      </div>

      <p className="text-sm font-normal text-muted-foreground">
        {state === "page"
          ? `Page now — the fast window is burning budget at ×${fast.toFixed(2)}.`
          : state === "ticket"
            ? `Open a ticket — the slow window is burning at ×${slow.toFixed(2)}, above the ×${ticketThreshold.toFixed(2)} ticket threshold.`
            : "Burn is within budget across both windows."}
      </p>
    </div>
  )
}

export { BurnRateCard }
