import * as React from "react"
import { CheckIcon as Check, Loader2Icon as CircleNotch } from "@kumi/icons"
import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

type DecisionPipelineStatus = "done" | "running" | "pending"

interface DecisionPipelineStep {
  label: string
  status: DecisionPipelineStatus
  /** Value this typed call extracted from the request. */
  value?: string
  /** Per-call cost, e.g. "$0.011" — summed into the footer total. */
  cost?: string
  /** Tokens spent by this call; summed into the footer when present. */
  tokens?: number | string
}

const STATUS_LABEL: Record<DecisionPipelineStatus, string> = {
  done: "done",
  running: "running",
  pending: "pending",
}

function parseCost(cost?: string): number | null {
  if (!cost) return null
  const match = cost.replace(/,/g, "").match(/\$?\s*(\d+(?:\.\d+)?)/)
  if (!match) return null
  const parsed = Number.parseFloat(match[1])
  return Number.isFinite(parsed) ? parsed : null
}

function formatCost(total: number) {
  if (total >= 1) return `$${total.toFixed(2)}`
  return `$${total.toFixed(4).replace(/\.?0+$/, "")}`
}

function parseTokens(tokens?: number | string): number | null {
  if (tokens === undefined) return null
  if (typeof tokens === "number") return Number.isFinite(tokens) ? tokens : null
  const match = tokens.replace(/,/g, "").match(/\d+/)
  return match ? Number.parseInt(match[0], 10) : null
}

function DecisionPipeline({
  request,
  steps,
  title = "Decision pipeline",
  totalCost,
  totalTokens,
  className,
}: {
  request: string
  steps: DecisionPipelineStep[]
  title?: string
  /** Overrides the summed per-step cost in the footer. */
  totalCost?: string
  /** Overrides the summed per-step tokens in the footer. */
  totalTokens?: number | string
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    if (reduceMotion) {
      setMounted(true)
      return
    }
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  const doneCount = steps.filter((step) => step.status === "done").length

  const costValues = steps
    .map((step) => parseCost(step.cost))
    .filter((value): value is number => value !== null)
  const costTotal =
    totalCost ??
    (costValues.length ? formatCost(costValues.reduce((sum, value) => sum + value, 0)) : null)

  const tokenValues = steps
    .map((step) => parseTokens(step.tokens))
    .filter((value): value is number => value !== null)
  const tokensTotal =
    parseTokens(totalTokens) ??
    (tokenValues.length ? tokenValues.reduce((sum, value) => sum + value, 0) : null)

  return (
    <div
      data-slot="decision-pipeline"
      className={cn(
        "flex w-full flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span
            key={doneCount}
            className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
          >
            {doneCount}/{steps.length} DONE
          </span>
        </p>
      </div>

      <div
        role="progressbar"
        aria-label={`${title} progress`}
        aria-valuenow={steps.length ? Math.round((doneCount / steps.length) * 100) : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${doneCount} of ${steps.length} steps done`}
        className="h-1 w-full overflow-hidden rounded-full bg-muted"
      >
        <span
          data-part="pipeline-fill"
          className="block h-full rounded-full bg-foreground transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${steps.length ? (doneCount / steps.length) * 100 : 0}%` }}
        />
      </div>

      <div className="rounded-xl bg-muted/50 px-3.5 py-3">
        <p className="text-micro">Request</p>
        <p className="mt-1.5 text-sm font-normal text-foreground">{request}</p>
      </div>

      {steps.length ? (
        <div className="w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-1 sm:snap-none">
          <ol className="s02-list-in flex items-stretch">
            {steps.map((step, index) => {
              const running = step.status === "running"
              const done = step.status === "done"
              const lit = done && index < steps.length - 1
              return (
                <React.Fragment key={`${step.label}-${index}`}>
                  {index > 0 ? (
                    <span
                      aria-hidden
                      className="relative h-px w-6 shrink-0 self-center bg-border/60 sm:w-8"
                    >
                      <span
                        className="absolute inset-y-0 left-0 bg-brand transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                        style={{ width: mounted && lit ? "100%" : "0%" }}
                      />
                    </span>
                  ) : null}
                  <li
                    data-status={step.status}
                    data-active={running || undefined}
                    className={cn(
                      "flex w-44 shrink-0 snap-start flex-col gap-2 rounded-xl bg-muted/40 p-3 transition-[background-color,box-shadow,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      running && "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent)]",
                      step.status === "pending" && "opacity-70",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "flex items-center gap-1.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)]",
                          running ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                            done && "bg-rx-emerald",
                            running && "bg-rx-sky s02-breathe",
                            step.status === "pending" && "bg-muted-foreground/40",
                          )}
                        />
                        #{index + 1}
                      </span>
                      {done ? (
                        <Check
                          key="done"
                          size={14}
                          weight="light"
                          aria-hidden
                          className="s02-check-pop shrink-0 text-foreground"
                        />
                      ) : running ? (
                        <CircleNotch
                          size={14}
                          weight="light"
                          aria-hidden
                          className="shrink-0 animate-spin text-foreground motion-reduce:animate-none"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="size-1.5 shrink-0 rounded-full bg-muted-foreground/50 transition-colors duration-200 ease-[var(--ease-snappy)]"
                        />
                      )}
                    </div>
                    <p
                      className={cn(
                        "text-sm leading-tight font-normal",
                        step.status === "pending" ? "text-muted-foreground" : "text-foreground",
                      )}
                    >
                      {step.label}
                      <span className="sr-only"> ({STATUS_LABEL[step.status]})</span>
                    </p>
                    {step.value ? (
                      <p
                        className={cn(
                          "font-dotmatrix text-xs break-all",
                          running ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {step.value}
                      </p>
                    ) : (
                      <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground/50">
                        —
                      </span>
                    )}
                    <p className="mt-auto font-dotmatrix text-xs text-muted-foreground">
                      {step.cost ?? "—"}
                    </p>
                  </li>
                </React.Fragment>
              )
            })}
          </ol>
        </div>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No decision steps yet.</p>
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-dotmatrix text-xs text-muted-foreground">
        <span>
          TOTAL{" "}
          <span
            key={costTotal ?? "none"}
            className="inline-block text-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
          >
            {costTotal ?? "—"}
          </span>
        </span>
        {tokensTotal !== null ? (
          <span>
            <span
              key={tokensTotal}
              className="inline-block text-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              {tokensTotal.toLocaleString()}
            </span>{" "}
            TOKENS
          </span>
        ) : (
          <span>{steps.length} STEPS</span>
        )}
      </div>
    </div>
  )
}

export { DecisionPipeline }
export type { DecisionPipelineStatus, DecisionPipelineStep }
