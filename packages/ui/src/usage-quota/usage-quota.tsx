import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { Gauge } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const usageQuotaVariants = cva(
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

export type UsageQuotaVariantProps = VariantProps<typeof usageQuotaVariants>

export interface UsageQuotaItem {
  id: string
  label: string
  used: number
  limit: number
  unit?: string
  resetLabel?: string
}

export interface UsageQuotaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Quota rows, e.g. tokens and requests for the current window. */
  quotas: UsageQuotaItem[]
  /** Panel title. Defaults to "Usage quota". */
  title?: string
  /** Percent at which a row turns amber. Defaults to 85. */
  warningAt?: number
  /** Formats counts. Defaults to locale numbers with compact millions. */
  formatValue?: (value: number) => string
}

function formatCompact(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 10_000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return value.toLocaleString("en-US")
}

function UsageQuota({
  quotas,
  title = "Usage quota",
  warningAt = 85,
  formatValue,
  variant,
  size,
  className,
  ...props
}: UsageQuotaProps & UsageQuotaVariantProps) {
  const format = formatValue ?? formatCompact
  const percents = quotas.map((q) => (q.limit > 0 ? Math.min(100, Math.round((q.used / q.limit) * 100)) : 0))
  const highest = percents.length ? Math.max(...percents) : 0

  return (
    <div data-slot="usage-quota" className={cn(usageQuotaVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        {quotas.length > 0 ? (
          <Badge variant="outline" className="shrink-0">
            <span className="font-dotmatrix tabular-nums">{highest}%</span>
            <span className="text-muted-foreground">peak</span>
          </Badge>
        ) : null}
      </div>

      {quotas.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No quotas configured.</p>
      ) : (
        <ul className="grid gap-3.5">
          {quotas.map((quota, index) => {
            const safeLimit = Math.max(0, quota.limit)
            const clamped = Math.min(Math.max(0, quota.used), Math.max(safeLimit, 1))
            const percent = percents[index] ?? 0
            const over = quota.used > safeLimit && safeLimit > 0
            const tone = over || percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
            const remaining = Math.max(0, safeLimit - quota.used)
            const unit = quota.unit ? ` ${quota.unit}` : ""
            return (
              <li key={quota.id} className="grid gap-1.5" data-tone={tone}>
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-normal text-foreground">{quota.label}</span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {format(quotas[index]?.used ?? 0)}
                    <span className="text-muted-foreground/60"> / </span>
                    {format(safeLimit)}
                    {unit}
                  </span>
                </div>
                <ProgressPrimitive.Root
                  role="meter"
                  value={clamped}
                  min={0}
                  max={Math.max(safeLimit, 1)}
                  aria-label={quota.label}
                  aria-valuetext={`${quota.label}: ${format(quota.used)} of ${format(safeLimit)}${unit} used (${percent}%)`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      className={cn(
                        tone === "rose" ? "bg-rx-rose" : tone === "amber" ? "bg-rx-amber" : "bg-brand",
                        "motion-reduce:transition-none [&>span]:hidden",
                      )}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span
                    className={cn(
                      "font-dotmatrix text-[0.7rem] tabular-nums",
                      over ? "text-rx-rose" : percent >= warningAt ? "text-rx-amber" : "text-muted-foreground",
                    )}
                  >
                    {over
                      ? `OVER BY ${format(quota.used - safeLimit)}${unit}`
                      : `${format(remaining)} LEFT · ${percent}%`}
                  </span>
                  {quota.resetLabel ? (
                    <span className="text-xs font-normal text-muted-foreground">{quota.resetLabel}</span>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { UsageQuota }
