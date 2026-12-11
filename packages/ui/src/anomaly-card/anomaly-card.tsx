import { CheckIcon as Check, InfoIcon as Info, TriangleAlertIcon as Warning } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

import { anomalyCardVariants, type AnomalyCardVariantProps } from "./anomaly-card.variants"
import type { AnomalyCardProps, AnomalyTone } from "./anomaly-card.types"

const TONE: Record<AnomalyTone, { label: string; banner: string; badgeText: string }> = {
  info: {
    label: "Info",
    banner: "bg-rx-sky/12 text-rx-sky",
    badgeText: "text-rx-sky",
  },
  warning: {
    label: "Warning",
    banner: "bg-rx-amber/12 text-rx-amber",
    badgeText: "text-rx-amber",
  },
  critical: {
    label: "Critical",
    banner: "bg-rx-rose/12 text-rx-rose",
    badgeText: "text-rx-rose",
  },
}

function formatDeviation(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "-" : ""
  return `${sign}${Math.abs(value)}`
}

function AnomalyCard({
  title,
  description,
  tone = "warning",
  metricLabel = "Observed",
  observed,
  expected,
  deviationPercent,
  deviationSuffix = "%",
  data,
  time,
  acknowledged = false,
  onAcknowledge,
  variant,
  density,
  className,
  children,
  ...props
}: AnomalyCardProps & AnomalyCardVariantProps) {
  const meta = TONE[tone]
  const ToneIcon = tone === "info" ? Info : Warning
  const hasStats = observed !== undefined || expected !== undefined

  return (
    <article
      data-slot="anomaly-card"
      data-tone={tone}
      data-acknowledged={acknowledged || undefined}
      className={cn(anomalyCardVariants({ variant, density }), className)}
      {...props}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          meta.banner,
        )}
      >
        {acknowledged ? (
          <Check
            key="acknowledged"
            size={14}
            weight="light"
            aria-hidden
            className="s02-check-pop shrink-0 text-rx-emerald"
          />
        ) : (
          <ToneIcon size={14} weight="light" aria-hidden className="shrink-0" />
        )}
        <p className="font-dotmatrix text-[0.68rem] tracking-wide uppercase">
          Anomaly detected
          {deviationPercent !== undefined
            ? ` · ${formatDeviation(deviationPercent)}${deviationSuffix} vs expected`
            : ""}
        </p>
        <Badge
          variant="outline"
          className={cn(
            "ml-auto shrink-0 border-border/35 bg-background/60 font-dotmatrix text-[0.62rem] tracking-wide uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            meta.badgeText,
          )}
        >
          {meta.label}
        </Badge>
      </div>

      <div className="min-w-0">
        <h3 className="text-sm leading-snug font-normal text-foreground">{title}</h3>
        {description ? (
          <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>

      {hasStats ? (
        <div className="grid grid-cols-2 gap-2">
          <div className="min-w-0 rounded-lg bg-muted/40 px-3 py-2.5">
            <p className="font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase">
              {metricLabel}
            </p>
            <p
              key={String(observed ?? "—")}
              className="s02-overlay-in mt-1 truncate font-dotmatrix text-sm font-normal text-foreground tabular-nums"
            >
              {observed ?? "—"}
            </p>
          </div>
          <div className="min-w-0 rounded-lg bg-muted/40 px-3 py-2.5">
            <p className="font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase">
              Expected
            </p>
            <p
              key={String(expected ?? "—")}
              className="s02-overlay-in mt-1 truncate font-dotmatrix text-sm font-normal text-foreground tabular-nums"
            >
              {expected ?? "—"}
            </p>
          </div>
        </div>
      ) : null}

      {data && data.length > 1 ? (
        <Sparkline data={data} label={`${title} series`} className="h-10 w-full" />
      ) : null}

      {children}

      {(time || onAcknowledge) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2">
          {time ? (
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {time}
            </p>
          ) : null}
          {onAcknowledge ? (
            <Button
              type="button"
              size="xs"
              variant={acknowledged ? "secondary" : "outline"}
              aria-pressed={acknowledged}
              onClick={onAcknowledge}
              className="ml-auto min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
            >
              {acknowledged ? (
                <>
                  <Check size={12} weight="light" aria-hidden />
                  Acknowledged
                </>
              ) : (
                "Acknowledge"
              )}
            </Button>
          ) : null}
        </div>
      )}
    </article>
  )
}

export { AnomalyCard }
