import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { Target, Warning } from "@phosphor-icons/react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const slaCardVariants = cva(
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

export type SlaCardVariantProps = VariantProps<typeof slaCardVariants>

export interface SlaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Customer-facing service the contract covers. */
  service?: string
  /** Contracted uptime target in percent. */
  target?: number
  /** Measured uptime over the window, in percent. */
  actual: number
  windowLabel?: string
  breachMinutes?: number
  /** Shown when the contract is missed, e.g. "SERVICE CREDITS AT RISK". */
  breachLabel?: string
}

const FILL_CLASS = {
  brand: "bg-brand",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
} as const

type SlaCardTone = keyof typeof FILL_CLASS

function SlaCard({
  service = "API platform",
  target = 99.9,
  actual,
  windowLabel,
  breachMinutes,
  breachLabel = "SERVICE CREDITS AT RISK",
  variant,
  size,
  className,
  ...props
}: SlaCardProps & SlaCardVariantProps) {
  const clamped = Math.min(100, Math.max(0, actual))
  const safeTarget = Math.min(100, Math.max(0, target))
  const meeting = clamped >= safeTarget
  const tone: SlaCardTone = meeting ? "brand" : clamped >= safeTarget - 0.05 ? "amber" : "rose"

  return (
    <div
      data-slot="sla-card"
      data-tone={tone}
      className={cn(slaCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Target size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{service}</span>
        </p>
        <Badge variant="outline" className="shrink-0 font-dotmatrix">
          SLA · CONTRACT
        </Badge>
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p className="font-dotmatrix text-2xl tabular-nums text-foreground">
          {clamped.toFixed(2)}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p className={cn("text-xs font-normal whitespace-nowrap", meeting ? "text-muted-foreground" : "text-rx-rose")}>
          {meeting ? "Meeting SLA" : "Below SLA"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col rounded-lg border border-border/35 bg-muted/30 px-3 py-2">
          <span className="font-dotmatrix text-xs text-muted-foreground">TARGET</span>
          <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
            {safeTarget.toFixed(2)}%
          </span>
        </div>
        <div className="flex flex-col rounded-lg border border-border/35 bg-muted/30 px-3 py-2">
          <span className="font-dotmatrix text-xs text-muted-foreground">ACTUAL</span>
          <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
            {clamped.toFixed(2)}%
          </span>
        </div>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={clamped}
        min={0}
        max={100}
        aria-label={`${service} SLA attainment`}
        aria-valuetext={`${clamped.toFixed(2)}% measured uptime against a contracted ${safeTarget.toFixed(2)}% SLA, ${meeting ? "meeting the contract" : "below the contract"}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_CLASS[tone], "motion-reduce:transition-none [&>span]:hidden")}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/80"
            style={{ left: `${safeTarget}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {windowLabel ?? "CONTRACT WINDOW"}
        </p>
        {breachMinutes !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {Math.round(Math.max(0, breachMinutes))} MIN BREACH
          </p>
        ) : null}
      </div>

      {!meeting ? (
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs whitespace-nowrap text-rx-rose">
          <Warning size={14} weight="light" aria-hidden className="shrink-0" />
          {breachLabel}
        </p>
      ) : null}
    </div>
  )
}

export { SlaCard }
