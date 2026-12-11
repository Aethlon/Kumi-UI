import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  SparkleIcon as Sparkle,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress, ProgressIndicator, ProgressTrack } from "../progress/progress"
import {
  suggestionCardVariants,
  type SuggestionCardVariantProps,
} from "./suggestion-card.variants"
import type {
  SuggestionCardProps,
  SuggestionState,
  SuggestionTone,
} from "./suggestion-card.types"

const TONE_BADGE: Record<SuggestionTone, "secondary" | "default" | "destructive"> = {
  suggestion: "secondary",
  opportunity: "default",
  caution: "destructive",
}

const TONE_LABEL: Record<SuggestionTone, string> = {
  suggestion: "Suggestion",
  opportunity: "Opportunity",
  caution: "Caution",
}

function SuggestionCard({
  title,
  description,
  tone = "suggestion",
  confidence,
  meta,
  applyLabel = "Apply suggestion",
  dismissLabel = "Dismiss",
  disabled = false,
  onApply,
  onDismiss,
  onUndo,
  variant,
  className,
  ...props
}: SuggestionCardProps & SuggestionCardVariantProps) {
  const [state, setState] = React.useState<SuggestionState>("pending")

  const clamped =
    confidence === undefined
      ? undefined
      : Math.min(100, Math.max(0, Math.round(confidence)))

  function apply() {
    setState("applied")
    onApply?.()
  }

  function dismiss() {
    setState("dismissed")
    onDismiss?.()
  }

  function undo() {
    setState("pending")
    onUndo?.()
  }

  return (
    <div
      data-slot="suggestion-card"
      data-state={state}
      className={cn(
        suggestionCardVariants({ variant }),
        "flex flex-col gap-3 p-4",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/50 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            tone === "opportunity"
              ? "border-brand/40 text-brand"
              : tone === "caution"
                ? "border-destructive/40 text-destructive"
                : "border-border/35 text-muted-foreground",
          )}
        >
          <Sparkle size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="min-w-0 text-sm font-semibold break-words text-foreground">
              {title}
            </p>
            <Badge
              variant={TONE_BADGE[tone]}
              className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
            >
              {TONE_LABEL[tone]}
            </Badge>
          </div>
          {description ? (
            <p className="mt-1 text-sm font-normal break-words text-muted-foreground">
              {description}
            </p>
          ) : null}
          {clamped !== undefined ? (
            <div className="mt-2.5 flex items-center gap-2">
              <Progress
                value={clamped}
                aria-label={`Suggestion confidence ${clamped} percent`}
                className="min-w-0 flex-1 gap-0"
              >
                <ProgressTrack className="h-1.5">
                  <ProgressIndicator className="bg-brand motion-reduce:transition-none" />
                </ProgressTrack>
              </Progress>
              <span
                key={clamped}
                className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
              >
                {clamped}% confidence
              </span>
            </div>
          ) : null}
          {meta ? (
            <p className="mt-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </div>
      </div>

      {state === "pending" ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            onClick={apply}
            className="min-h-11 gap-1.5"
          >
            <Check size={12} weight="light" aria-hidden data-icon="inline-start" />
            {applyLabel}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled}
            onClick={dismiss}
            className="min-h-11 gap-1.5"
          >
            <X size={12} weight="light" aria-hidden data-icon="inline-start" />
            {dismissLabel}
          </Button>
        </div>
      ) : (
        <div
          role="status"
          className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/35 px-3 py-2 motion-safe:animate-[s02-pop-in_220ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {state === "applied" ? (
            <Check size={14} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          ) : (
            <X size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          )}
          <p className="min-w-0 flex-1 text-sm font-normal text-muted-foreground">
            {state === "applied" ? "Suggestion applied." : "Suggestion dismissed."}
          </p>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={undo}
            className="min-h-11 gap-1.5"
            aria-label="Undo suggestion decision"
          >
            <ArrowCounterClockwise
              size={12}
              weight="light"
              aria-hidden
              data-icon="inline-start"
            />
            Undo
          </Button>
        </div>
      )}
    </div>
  )
}

export { SuggestionCard }
