import * as React from "react"
import { CheckIcon as Check, SparkleIcon as Sparkle, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { smartCardVariants, type SmartCardVariantProps } from "./smart-card.variants"
import type { SmartCardProps, SmartCardState } from "./smart-card.types"

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function SmartCard({
  title,
  insight,
  confidence = 0.8,
  meta,
  state: stateProp,
  defaultState = "suggested",
  onApply,
  onDismiss,
  onUndo,
  applyLabel = "Apply",
  dismissLabel = "Dismiss",
  variant,
  size,
  className,
  children,
  ...props
}: SmartCardProps & SmartCardVariantProps) {
  const [internalState, setInternalState] = React.useState<SmartCardState>(defaultState)
  const state = stateProp ?? internalState
  const pct = Math.round(clamp01(confidence) * 100)
  const barClass =
    pct >= 75 ? "bg-rx-emerald" : pct >= 50 ? "bg-brand" : "bg-rx-amber"

  function transition(next: SmartCardState) {
    if (stateProp === undefined) setInternalState(next)
  }

  function apply() {
    transition("applied")
    onApply?.()
  }

  function dismiss() {
    transition("dismissed")
    onDismiss?.()
  }

  function undo() {
    transition("suggested")
    onUndo?.()
  }

  return (
    <div
      data-slot="smart-card"
      data-state={state}
      className={cn(smartCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25"
        >
          <Sparkle size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 truncate text-sm font-normal text-foreground">{title}</p>
            <span className="flex shrink-0 items-baseline gap-1.5">
              <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                Confidence
              </span>
              <span className="font-dotmatrix text-xs text-foreground tabular-nums">{pct}%</span>
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
            {insight}
          </p>
          <div
            role="progressbar"
            aria-label="Confidence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="mt-2.5 h-1 overflow-hidden rounded-full bg-muted"
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                barClass,
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          {meta ? (
            <p className="mt-2 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
          {children}
        </div>
      </div>

      {state === "suggested" ? (
        <div
          key="suggested"
          className="flex items-center gap-2 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          <Button variant="secondary" size="sm" onClick={dismiss} className="flex-1">
            {dismissLabel}
          </Button>
          <Button size="sm" onClick={apply} className="flex-1">
            {applyLabel}
          </Button>
        </div>
      ) : (
        <div
          key={state}
          className="flex items-center gap-2.5 rounded-lg bg-muted/40 px-3 py-2 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {state === "applied" ? (
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          ) : (
            <X size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          )}
          <p aria-live="polite" className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
            {state === "applied" ? "Applied" : "Dismissed"} · {title}
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={undo}
            className="shrink-0 text-muted-foreground"
          >
            Undo
          </Button>
        </div>
      )}
    </div>
  )
}

export { SmartCard }
