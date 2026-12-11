import type { HTMLAttributes } from "react"
import { CheckIcon as Check, EyeIcon as Eye } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"

export const threatCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ThreatCardVariantProps = VariantProps<typeof threatCardVariants>

export type ThreatCardSeverity = "low" | "medium" | "high" | "critical"

export interface ThreatCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  actor?: string
  threatType?: string
  severity: ThreatCardSeverity
  confidence?: number
  status?: string
  description?: string
  indicatorCount?: number
  acknowledged?: boolean
  onAcknowledge?: () => void
  acknowledgeLabel?: string
}

const SEVERITY_BADGE: Record<ThreatCardSeverity, string> = {
  low: "border-border/35 bg-muted/50 text-rx-emerald",
  medium: "border-border/35 bg-muted/50 text-rx-amber",
  high: "border-border/35 bg-muted/50 text-rx-orange",
  critical: "border-border/35 bg-muted/50 text-rx-rose",
}

const SEVERITY_LABEL: Record<ThreatCardSeverity, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
}

function ThreatCard({
  title,
  actor,
  threatType,
  severity,
  confidence,
  status,
  description,
  indicatorCount,
  acknowledged = false,
  onAcknowledge,
  acknowledgeLabel = "Acknowledge threat",
  variant,
  size,
  className,
  ...props
}: ThreatCardProps & ThreatCardVariantProps) {
  const meta: Array<{ label: string; value: string }> = []
  if (actor) meta.push({ label: "Actor", value: actor })
  if (threatType) meta.push({ label: "Type", value: threatType })
  if (confidence !== undefined)
    meta.push({ label: "Confidence", value: `${Math.round(Math.min(100, Math.max(0, confidence)))}%` })
  if (indicatorCount !== undefined) meta.push({ label: "Indicators", value: String(indicatorCount) })

  return (
    <div
      data-slot="threat-card"
      data-severity={severity}
      data-acknowledged={acknowledged}
      className={cn(threatCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Eye size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="min-w-0">{title}</span>
        </p>
        <span className="flex shrink-0 flex-wrap gap-1.5">
          {status ? (
            <Badge variant="outline" className="border-border/35 bg-muted/50">
              {status}
            </Badge>
          ) : null}
          <Badge
            key={severity}
            variant="outline"
            className={cn(
              SEVERITY_BADGE[severity],
              "transition-colors duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-pop-in_200ms_var(--ease-snappy)] motion-reduce:transition-none motion-reduce:animate-none",
            )}
          >
            {SEVERITY_LABEL[severity]}
          </Badge>
        </span>
      </div>

      {description ? <p className="font-normal text-muted-foreground">{description}</p> : null}

      {meta.length ? (
        <dl className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/35 pt-3">
          {meta.map((entry) => (
            <div key={entry.label} className="min-w-0">
              <dt className="text-xs font-normal text-muted-foreground">{entry.label}</dt>
              <dd
                key={entry.value}
                className="truncate font-dotmatrix text-xs tabular-nums text-foreground motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
              >
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {onAcknowledge ? (
        acknowledged ? (
          <p
            role="status"
            className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground motion-safe:animate-[s02-pop-in_220ms_var(--ease-snappy)] motion-reduce:animate-none"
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
              className="min-h-11"
            >
              {acknowledgeLabel}
            </Button>
          </div>
        )
      ) : null}
    </div>
  )
}

export { ThreatCard }
