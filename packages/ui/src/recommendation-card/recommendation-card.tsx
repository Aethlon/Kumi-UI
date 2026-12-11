import * as React from "react"
import {
  ArrowRightIcon as ArrowRight,
  CircleCheckIcon as CheckCircle,
  SparkleIcon as Sparkle,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { recommendationCardVariants, type RecommendationCardVariantProps } from "./recommendation-card.variants"
import type {
  RecommendationCardProps,
  RecommendationHorizon,
  RecommendationLevel,
} from "./recommendation-card.types"

const LEVEL_SCORE: Record<RecommendationLevel, number> = { high: 3, medium: 2, low: 1 }

const HORIZON_LABEL: Record<RecommendationHorizon, string> = {
  now: "Do now",
  next: "Do next",
  later: "Later",
}

function priorityFor(impact: RecommendationLevel, effort: RecommendationLevel) {
  const score = LEVEL_SCORE[impact] - LEVEL_SCORE[effort]
  if (score >= 2) return { label: "High priority", badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald" }
  if (score >= 0) return { label: "Worth doing", badgeClass: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky" }
  return { label: "Defer", badgeClass: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber" }
}

function Meter({ label, level, barClass }: { label: string; level: RecommendationLevel; barClass: string }) {
  const filled = LEVEL_SCORE[level]
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">{label}</span>
        <span className="font-dotmatrix text-[0.7rem] text-foreground uppercase">{level}</span>
      </div>
      <div className="flex gap-1" role="img" aria-label={`${label}: ${level}`}>
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            aria-hidden
            style={{ animationDelay: `${(step - 1) * 60}ms` }}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none motion-safe:animate-[s02-fade-in_180ms_var(--ease-snappy)_both]",
              step <= filled ? barClass : "bg-muted",
            )}
          />
        ))}
      </div>
    </div>
  )
}

type RecommendationState = "pending" | "accepted" | "dismissed"

function RecommendationCard({
  title,
  summary,
  impact,
  effort,
  confidence,
  horizon = "next",
  expectedBenefit,
  owner,
  onAccept,
  onDismiss,
  className,
  variant,
  size,
  ...props
}: RecommendationCardProps & RecommendationCardVariantProps) {
  const [state, setState] = React.useState<RecommendationState>("pending")
  const priority = priorityFor(impact, effort)
  const clampedConfidence =
    confidence === undefined ? null : Math.max(0, Math.min(100, Math.round(confidence)))

  if (state !== "pending") {
    const accepted = state === "accepted"
    return (
      <div
        data-slot="recommendation-card"
        data-state={state}
        className={cn(
          recommendationCardVariants({ variant, size }),
          "motion-safe:animate-[s02-pop-in_220ms_var(--ease-smooth)_both] flex-row items-center gap-2.5 py-3",
          className,
        )}
        {...props}
      >
        {accepted ? (
          <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
        ) : (
          <XCircle size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        )}
        <p
          role="status"
          className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground"
        >
          {accepted ? "Accepted" : "Dismissed"} ·{" "}
          <span className="text-foreground">{title}</span>
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setState("pending")}
          className="min-h-11 shrink-0 gap-1 text-muted-foreground sm:min-h-7"
        >
          Undo
          <ArrowRight size={14} weight="light" aria-hidden className="rotate-180" />
        </Button>
      </div>
    )
  }

  return (
    <article
      data-slot="recommendation-card"
      data-state="pending"
      className={cn(
        recommendationCardVariants({ variant, size }),
        "motion-safe:animate-[s02-pop-in_220ms_var(--ease-smooth)_both]",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"
        >
          <Sparkle size={18} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-normal text-foreground">{title}</h3>
          <p className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{summary}</p>
        </div>
        <Badge variant="outline" className={cn("shrink-0 font-dotmatrix text-[0.65rem]", priority.badgeClass)}>
          {priority.label.toUpperCase()}
        </Badge>
      </div>

      <div className="flex min-w-0 gap-4 rounded-xl bg-muted/40 px-3.5 py-3">
        <Meter label="Impact" level={impact} barClass="bg-rx-emerald" />
        <Meter label="Effort" level={effort} barClass="bg-rx-amber" />
      </div>

      <dl className="flex flex-wrap gap-x-4 gap-y-1.5 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
        <div className="flex items-center gap-1.5">
          <dt className="uppercase">Horizon</dt>
          <dd className="text-foreground">{HORIZON_LABEL[horizon].toUpperCase()}</dd>
        </div>
        {clampedConfidence !== null ? (
          <div className="flex items-center gap-1.5">
            <dt className="uppercase">Confidence</dt>
            <dd className="text-foreground">{clampedConfidence}%</dd>
          </div>
        ) : null}
        {owner ? (
          <div className="flex items-center gap-1.5">
            <dt className="uppercase">Owner</dt>
            <dd className="text-foreground">{owner.toUpperCase()}</dd>
          </div>
        ) : null}
      </dl>

      {expectedBenefit ? (
        <p className="text-xs font-normal leading-relaxed text-muted-foreground">
          <span className="font-dotmatrix text-[0.68rem] text-brand">EXPECTED · </span>
          {expectedBenefit}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2 border-t border-border/25 pt-3.5">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => {
            setState("dismissed")
            onDismiss?.()
          }}
          className="min-h-11 text-muted-foreground sm:min-h-7"
        >
          Dismiss
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setState("accepted")
            onAccept?.()
          }}
          className="ml-auto min-h-11 gap-1.5 sm:min-h-7"
        >
          Accept recommendation
          <ArrowRight size={14} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </article>
  )
}

export { RecommendationCard }
