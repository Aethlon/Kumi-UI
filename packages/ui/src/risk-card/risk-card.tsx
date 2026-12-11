import type { HTMLAttributes } from "react"
import { CheckIcon as Check, ShieldWarningIcon as ShieldWarning } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"

export const riskCardVariants = cva(
  "motion-safe:animate-[s02-pop-in_220ms_var(--ease-smooth)_both] flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RiskCardVariantProps = VariantProps<typeof riskCardVariants>

export type RiskCardLevel = "low" | "medium" | "high" | "critical"

export interface RiskCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  level: RiskCardLevel
  description?: string
  mitigation?: string
  likelihood?: number
  impact?: number
  acknowledged?: boolean
  onAcknowledge?: () => void
  acknowledgeLabel?: string
}

/* Level tint lives on the badge (the indicator) only; the printed
   Low / Medium / High / Critical word always carries the meaning. */
const LEVEL_BADGE: Record<RiskCardLevel, string> = {
  low: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  medium: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
  high: "border-rx-orange/30 bg-rx-orange/15 text-rx-orange",
  critical: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
}

const LEVEL_LABEL: Record<RiskCardLevel, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
}

function RiskCard({
  title,
  level,
  description,
  mitigation,
  likelihood,
  impact,
  acknowledged = false,
  onAcknowledge,
  acknowledgeLabel = "Acknowledge risk",
  variant,
  size,
  className,
  ...props
}: RiskCardProps & RiskCardVariantProps) {
  const exposure =
    likelihood !== undefined && impact !== undefined
      ? Math.round(Math.min(10, Math.max(0, likelihood)) * Math.min(10, Math.max(0, impact)))
      : undefined

  return (
    <div
      data-slot="risk-card"
      data-level={level}
      className={cn(riskCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <ShieldWarning size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="min-w-0">{title}</span>
        </p>
        <Badge variant="outline" className={cn("shrink-0", LEVEL_BADGE[level])}>
          {LEVEL_LABEL[level]}
        </Badge>
      </div>

      {description ? <p className="font-normal text-muted-foreground">{description}</p> : null}

      {likelihood !== undefined || impact !== undefined ? (
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {likelihood !== undefined ? <span>Likelihood {Math.round(likelihood)}</span> : null}
          {impact !== undefined ? <span>Impact {Math.round(impact)}</span> : null}
          {exposure !== undefined ? <span>Exposure {exposure}</span> : null}
        </p>
      ) : null}

      {mitigation ? (
        <div className="grid gap-1 border-t border-border/35 pt-3">
          <p className="text-xs font-normal text-muted-foreground">Mitigation</p>
          <p className="font-normal text-foreground">{mitigation}</p>
        </div>
      ) : null}

      {onAcknowledge ? (
        acknowledged ? (
          <p
            role="status"
            className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground motion-safe:animate-[s02-pop-in_220ms_var(--ease-smooth)_both]"
          >
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            Acknowledged
          </p>
        ) : (
          <div className="flex justify-end border-t border-border/35 pt-3">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onAcknowledge}
              aria-label={acknowledgeLabel}
              className="min-h-11 sm:min-h-7"
            >
              {acknowledgeLabel}
            </Button>
          </div>
        )
      ) : null}
    </div>
  )
}

export { RiskCard }
