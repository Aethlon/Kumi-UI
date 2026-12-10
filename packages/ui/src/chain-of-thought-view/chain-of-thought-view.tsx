import * as React from "react"
import { Brain, GitBranch } from "@phosphor-icons/react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  chainOfThoughtViewVariants,
  type ChainOfThoughtViewVariantProps,
} from "./chain-of-thought-view.variants"
import type { ChainOfThoughtViewProps } from "./chain-of-thought-view.types"

function formatMs(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}MS`
  return `${(ms / 1000).toFixed(2)}S`
}

/*
 * ChainOfThoughtView — collapsible thought steps on a numbered timeline.
 * Deliberately NOT a re-skin of ReasoningSummary: that component is a
 * compact collapsible summary (one trigger, plain step labels). Here every
 * step is its own disclosure with a numbered node, a printed duration, an
 * expandable thought body, per-step confidence, and tool references —
 * plus expand-all / collapse-all controls for inspection.
 */
function ChainOfThoughtView({
  steps,
  title = "Chain of thought",
  summary,
  defaultOpenIds = [],
  openIds,
  onToggleStep,
  className,
  variant,
  size = "md",
  ...props
}: ChainOfThoughtViewProps & ChainOfThoughtViewVariantProps) {
  const [internalIds, setInternalIds] = React.useState<string[]>(defaultOpenIds)
  const open = openIds ?? internalIds

  const totalMs = steps.reduce((sum, step) => sum + step.durationMs, 0)
  const allOpen = steps.length > 0 && steps.every((step) => open.includes(step.id))

  function setOpen(next: string[], changed: (typeof steps)[number], isOpen: boolean) {
    if (openIds === undefined) setInternalIds(next)
    onToggleStep?.(changed, isOpen)
  }

  function toggle(step: (typeof steps)[number]) {
    const isOpen = open.includes(step.id)
    const next = isOpen
      ? open.filter((id) => id !== step.id)
      : [...open, step.id]
    setOpen(next, step, !isOpen)
  }

  function toggleAll() {
    const next = allOpen ? [] : steps.map((step) => step.id)
    if (openIds === undefined) setInternalIds(next)
    for (const step of steps) onToggleStep?.(step, !allOpen)
  }

  return (
    <div
      data-slot="chain-of-thought-view"
      className={cn(chainOfThoughtViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Brain size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {summary ? (
            <p className="truncate text-xs font-normal text-muted-foreground">{summary}</p>
          ) : null}
        </div>
        <p className="shrink-0 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {steps.length} STEPS · {formatMs(totalMs)}
        </p>
        <Button
          variant="ghost"
          size="xs"
          aria-pressed={allOpen}
          onClick={toggleAll}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </Button>
      </div>

      {steps.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No thought steps recorded.
        </p>
      ) : (
        <ol className="relative mt-3 grid gap-1" aria-label="Thought steps">
          <span
            aria-hidden
            className="absolute top-3 bottom-3 left-[19px] w-px bg-border/60"
          />
          {steps.map((step, index) => {
            const expanded = open.includes(step.id)
            const confidence =
              step.confidence === undefined
                ? null
                : Math.min(100, Math.max(0, Math.round(step.confidence)))
            return (
              <li
                key={step.id}
                className={cn(
                  "relative min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                  expanded ? "bg-muted/60" : "hover:bg-muted/40",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Thought step ${index + 1}: ${step.title}`}
                  onClick={() => toggle(step)}
                  className="flex w-full min-w-0 items-start gap-3 rounded-lg px-2 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-[0.65rem] tabular-nums",
                      expanded
                        ? "bg-brand text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid min-w-0 flex-1 gap-0.5">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                        {step.title}
                      </span>
                      {step.branched ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-rx-violet/15 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] tracking-widest text-rx-violet">
                          <GitBranch size={10} weight="light" aria-hidden />
                          BRANCH
                        </span>
                      ) : null}
                      <ChevronDownIcon
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                          expanded && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </span>
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {formatMs(step.durationMs)}
                      {confidence !== null ? ` · CONFIDENCE ${confidence}%` : ""}
                      {step.toolRefs?.length
                        ? ` · ${step.toolRefs.length} TOOL${step.toolRefs.length === 1 ? "" : "S"}`
                        : ""}
                    </span>
                  </span>
                </button>
                {expanded ? (
                  <div className="s02-reveal grid gap-2 px-2 pb-2.5 pl-[2.75rem]">
                    <p className="text-sm font-normal wrap-break-word text-muted-foreground">
                      {step.thought}
                    </p>
                    {confidence !== null ? (
                      <span className="flex items-center gap-2">
                        <span
                          role="meter"
                          aria-label={`Confidence ${confidence}`}
                          aria-valuenow={confidence}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-1.5 w-24 overflow-hidden rounded-lg bg-muted"
                        >
                          <span
                            className={cn(
                              "block h-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                              confidence >= 70 ? "bg-brand" : "bg-rx-amber",
                            )}
                            style={{ width: `${confidence}%` }}
                          />
                        </span>
                        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                          {confidence}%
                        </span>
                      </span>
                    ) : null}
                    {step.toolRefs?.length ? (
                      <span className="flex flex-wrap gap-1.5">
                        {step.toolRefs.map((ref) => (
                          <span
                            key={ref}
                            className="rounded-lg bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground"
                          >
                            {ref}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { ChainOfThoughtView }
