import * as React from "react"
import { Check, Clock } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import {
  reasoningTraceVariants,
  type ReasoningTraceVariantProps,
} from "./reasoning-trace.variants"
import type {
  ReasoningTraceProps,
  ReasoningTraceStep,
} from "./reasoning-trace.types"

function formatMs(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}MS`
  return `${(ms / 1000).toFixed(2)}S`
}

/*
 * ReasoningTrace — an elapsed-time waterfall of reasoning steps. Unlike
 * ReasoningSummary (a collapsible one-line summary), every step here is a
 * timeline node with its own duration bar, a cumulative clock readout, and
 * an expandable detail. Bars are normalised to the slowest step; every
 * value is also printed.
 */
function ReasoningTrace({
  steps,
  title = "Reasoning trace",
  totalMs,
  defaultSelectedId,
  selectedId,
  onStepSelect,
  className,
  variant,
  size = "md",
  ...props
}: ReasoningTraceProps & ReasoningTraceVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? steps.find((step) => step.status === "active")?.id ?? null,
  )
  const activeId = selectedId ?? internalId

  const computedTotal = steps.reduce((sum, step) => sum + step.elapsedMs, 0)
  const total = totalMs ?? computedTotal
  const maxElapsed = Math.max(1, ...steps.map((step) => step.elapsedMs))

  let cumulative = 0
  const rows = steps.map((step) => {
    cumulative += step.elapsedMs
    return { step, cumulative }
  })

  function toggle(step: ReasoningTraceStep) {
    const next = activeId === step.id ? null : step.id
    if (selectedId === undefined) setInternalId(next)
    onStepSelect?.(step)
  }

  return (
    <div
      data-slot="reasoning-trace"
      className={cn(reasoningTraceVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Clock size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {steps.length} STEPS · {formatMs(total)} TOTAL
        </p>
      </div>

      {steps.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No steps recorded yet.
        </p>
      ) : (
        <ol className="relative mt-3 grid gap-0.5" aria-label="Reasoning steps">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[18px] w-px bg-border/60"
          />
          {rows.map(({ step, cumulative: clock }) => {
            const status = step.status ?? "done"
            const expanded = activeId === step.id
            const barPct = Math.round((step.elapsedMs / maxElapsed) * 100)
            return (
              <li key={step.id} className="relative min-w-0">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Step: ${step.label}`}
                  onClick={() => toggle(step)}
                  className={cn(
                    "flex w-full min-w-0 items-start gap-3 rounded-lg px-2 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50",
                    expanded && "bg-muted/60",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "relative z-10 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-lg",
                      status === "done" && "bg-rx-emerald/15 text-rx-emerald",
                      status === "active" && "bg-brand/15 text-brand",
                      status === "pending" &&
                        "bg-muted text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]",
                      status === "error" && "bg-rx-rose/15 text-rx-rose",
                    )}
                  >
                    {status === "done" ? (
                      <Check size={12} weight="light" aria-hidden />
                    ) : status === "active" ? (
                      <span className="s02-breathe size-2 rounded-lg bg-brand" />
                    ) : status === "error" ? (
                      <span className="font-dotmatrix text-[0.6rem]">!</span>
                    ) : (
                      <span className="size-2 rounded-lg bg-muted-foreground/40" />
                    )}
                  </span>
                  <span className="grid min-w-0 flex-1 gap-1.5">
                    <span className="flex min-w-0 items-baseline gap-2">
                      <span
                        className={cn(
                          "min-w-0 flex-1 wrap-break-word text-sm font-normal",
                          status === "pending"
                            ? "text-muted-foreground"
                            : "text-foreground",
                        )}
                      >
                        {step.label}
                      </span>
                      <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                        {formatMs(step.elapsedMs)} · +{formatMs(clock)}
                      </span>
                    </span>
                    <span
                      role="meter"
                      aria-label={`${step.label} duration ${formatMs(step.elapsedMs)}`}
                      aria-valuenow={Math.round(step.elapsedMs)}
                      aria-valuemin={0}
                      aria-valuemax={Math.round(maxElapsed)}
                      className="h-1 w-full min-w-0 overflow-hidden rounded-lg bg-muted"
                    >
                      <span
                        className={cn(
                          "block h-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                          status === "done" && "bg-rx-emerald",
                          status === "active" && "bg-brand",
                          status === "pending" && "bg-muted-foreground/40",
                          status === "error" && "bg-rx-rose",
                        )}
                        style={{ width: `${barPct}%` }}
                      />
                    </span>
                    {expanded && step.detail ? (
                      <span className="s02-reveal block text-xs font-normal wrap-break-word text-muted-foreground">
                        {step.detail}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { ReasoningTrace }
