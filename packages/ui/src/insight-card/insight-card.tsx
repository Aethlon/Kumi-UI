import { CheckIcon as Check, LightbulbIcon as Lightbulb } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { insightCardVariants, type InsightCardVariantProps } from "./insight-card.variants"
import type { InsightCardProps } from "./insight-card.types"

function deriveLevel(confidence: number | undefined, level: InsightCardProps["confidenceLevel"]) {
  if (level) return level
  if (confidence === undefined) return "medium" as const
  if (confidence >= 75) return "high" as const
  if (confidence >= 45) return "medium" as const
  return "low" as const
}

function InsightCard({
  title,
  description,
  confidence,
  confidenceLevel,
  time,
  source,
  acknowledged = false,
  acknowledgeLabel = "Acknowledge",
  onAcknowledge,
  variant,
  density,
  className,
  children,
  ...props
}: InsightCardProps & InsightCardVariantProps) {
  const level = deriveLevel(confidence, confidenceLevel)
  const clamped =
    confidence === undefined ? undefined : Math.min(100, Math.max(0, Math.round(confidence)))
  const badgeText = clamped === undefined ? level.toUpperCase() : `${level.toUpperCase()} ${clamped}%`
  const badgeTextClass =
    level === "high" ? "text-rx-emerald" : level === "medium" ? "text-rx-sky" : "text-rx-amber"

  return (
    <article
      data-slot="insight-card"
      data-confidence-level={level}
      data-acknowledged={acknowledged || undefined}
      className={cn(insightCardVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 text-brand"
        >
          <Lightbulb size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm leading-snug font-normal text-foreground">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 border-border/35 font-dotmatrix text-[0.62rem] tracking-wide uppercase",
            badgeTextClass,
          )}
        >
          {badgeText}
        </Badge>
      </div>

      {children}

      {clamped !== undefined ? (
        <div className="grid gap-1.5">
          <Progress value={clamped} aria-label={`Confidence ${clamped}%`} className="gap-0" />
          <p className="font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase">
            Confidence {clamped}%
          </p>
        </div>
      ) : null}

      {(time || source || onAcknowledge) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2">
          {(time || source) && (
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {[source, time].filter(Boolean).join(" · ")}
            </p>
          )}
          {onAcknowledge ? (
            <Button
              type="button"
              size="xs"
              variant={acknowledged ? "secondary" : "outline"}
              aria-pressed={acknowledged}
              onClick={onAcknowledge}
              className="ml-auto min-h-11"
            >
              {acknowledged ? (
                <>
                  <Check size={12} weight="light" aria-hidden className="s02-check-pop" />
                  Acknowledged
                </>
              ) : (
                acknowledgeLabel
              )}
            </Button>
          ) : null}
        </div>
      )}
    </article>
  )
}

export { InsightCard }
