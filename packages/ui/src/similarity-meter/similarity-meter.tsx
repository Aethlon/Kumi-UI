import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { ArrowsLeftRightIcon as ArrowsLeftRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import {
  similarityMeterVariants,
  type SimilarityMeterVariantProps,
} from "./similarity-meter.variants"
import type { SimilarityMeterProps, SimilarityVerdict } from "./similarity-meter.types"

const VERDICT_CONFIG: Record<
  SimilarityVerdict,
  { label: string; badgeClassName: string; fillClassName: string }
> = {
  "near-duplicate": {
    label: "Near duplicate",
    badgeClassName: "bg-rx-rose/10 text-rx-rose",
    fillClassName: "bg-rx-rose",
  },
  related: {
    label: "Related",
    badgeClassName: "bg-rx-sky/10 text-rx-sky",
    fillClassName: "bg-rx-sky",
  },
  distinct: {
    label: "Distinct",
    badgeClassName: "bg-rx-emerald/10 text-rx-emerald",
    fillClassName: "bg-rx-emerald",
  },
}

function verdictFor(score: number): SimilarityVerdict {
  if (score >= 0.8) return "near-duplicate"
  if (score >= 0.5) return "related"
  return "distinct"
}

function SimilarityMeter({
  className,
  variant,
  size,
  leftLabel,
  rightLabel,
  leftMeta,
  rightMeta,
  score,
  heading = "Similarity",
  ...props
}: SimilarityMeterProps & SimilarityMeterVariantProps) {
  const clamped = Math.min(1, Math.max(0, score))
  const percent = Math.round(clamped * 100)
  const verdict = verdictFor(clamped)
  const config = VERDICT_CONFIG[verdict]

  return (
    <div
      data-slot="similarity-meter"
      data-verdict={verdict}
      data-score={percent}
      className={cn(similarityMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{leftLabel}</p>
          {leftMeta ? (
            <p className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground lowercase">
              {leftMeta}
            </p>
          ) : null}
        </div>
        <ArrowsLeftRight
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground"
        />
        <div className="min-w-0 flex-1 text-right">
          <p className="truncate text-sm font-normal text-foreground">{rightLabel}</p>
          {rightMeta ? (
            <p className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground lowercase">
              {rightMeta}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="sr-only">{heading}</h3>
        <span
          key={percent}
          aria-hidden
          className="font-dotmatrix text-3xl text-foreground tabular-nums animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {percent}%
        </span>
        <Badge
          key={verdict}
          variant="secondary"
          className={cn(
            "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none",
            config.badgeClassName,
          )}
        >
          {config.label}
        </Badge>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          score {clamped.toFixed(2)}
        </span>
      </div>

      <ProgressPrimitive.Root
        value={percent}
        min={0}
        max={100}
        aria-label={`Similarity between ${leftLabel} and ${rightLabel}: ${percent}% (${config.label})`}
        className="mt-2 w-full"
      >
        <ProgressTrack className="h-2.5">
          <ProgressIndicator
            className={cn(
              config.fillClassName,
              "transition-[width,background-color] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div
        aria-hidden
        className="mt-1 flex justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
      >
        <span>0.0</span>
        <span>0.5</span>
        <span>1.0</span>
      </div>
    </div>
  )
}

export { SimilarityMeter }
