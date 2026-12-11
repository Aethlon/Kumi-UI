import * as React from "react"
import { CheckIcon as Check, CircleIcon as Circle } from "@kumi/icons"

import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"
import { runProgressVariants, type RunProgressVariantProps } from "./run-progress.variants"
import type { RunProgressProps } from "./run-progress.types"

function clampPercent(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/** Eased cubic tween between numeric values (no springs); instant when reduced. */
function useTweenedNumber(target: number, duration = 350) {
  const [display, setDisplay] = React.useState(target)
  const displayRef = React.useRef(target)

  React.useEffect(() => {
    const from = displayRef.current
    const apply = (next: number) => {
      displayRef.current = next
      setDisplay(next)
    }
    if (prefersReducedMotion() || from === target || typeof requestAnimationFrame !== "function") {
      apply(target)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      apply(from + (target - from) * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return Math.round(display)
}

function RunProgress({
  value = 0,
  phase = "Working",
  stepsDone,
  stepsTotal,
  etaLabel,
  phases = [],
  title = "Run progress",
  className,
  variant,
  size,
  ...props
}: RunProgressProps & RunProgressVariantProps) {
  const percent = clampPercent(value)
  const tweenedPercent = useTweenedNumber(percent)
  const done = stepsDone !== undefined ? Math.max(0, Math.trunc(stepsDone)) : undefined
  const total = stepsTotal !== undefined ? Math.max(0, Math.trunc(stepsTotal)) : undefined
  const status = percent >= 100 ? ("done" as const) : percent > 0 ? ("running" as const) : ("idle" as const)

  return (
    <section
      data-slot="run-progress"
      data-percent={percent}
      data-status={status}
      aria-label={title}
      className={cn(runProgressVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        title={title}
        subtitle={phase}
        right={<AgentStatusPill status={status} label={status === "done" ? "Complete" : status} />}
      />

      <div className="flex min-w-0 flex-wrap items-end justify-between gap-2">
        <p className="min-w-0 truncate text-sm font-normal text-foreground">{phase}</p>
        <p className="font-dotmatrix text-xl text-foreground tabular-nums">
          <span data-slot="run-progress-value" className="inline-block">
            {tweenedPercent}
          </span>
          <span className="text-xs text-muted-foreground">%</span>
        </p>
      </div>

      <Progress
        value={percent}
        aria-label={`${phase}: ${percent}% complete`}
        className="[&_[data-slot=progress-indicator]]:bg-brand [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] [&_[data-slot=progress-indicator]]:duration-[var(--duration-layout)] motion-reduce:[&_[data-slot=progress-indicator]]:transition-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        <span>
          <span
            key={`steps-${done ?? "none"}-${total ?? "none"}`}
            className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {total !== undefined && total > 0
              ? `STEP ${Math.min(done ?? 0, total)} / ${total}`
              : done !== undefined
                ? `STEP ${done}`
                : "NO STEPS YET"}
          </span>
        </span>
        {etaLabel ? (
          <span
            key={etaLabel}
            className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {etaLabel}
          </span>
        ) : null}
      </div>

      {phases.length > 0 ? (
        <ol className="s02-list-in flex flex-col gap-1">
          {phases.map((item, index) => (
            <li
              key={item.id ?? `${item.label}-${index}`}
              data-phase-state={item.state}
              className={cn(
                "flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                item.state === "active" ? "bg-muted/70 text-foreground" : "text-muted-foreground",
              )}
            >
              {item.state === "done" ? (
                <Check
                  size={13}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-rx-emerald motion-safe:animate-[s02-check-pop_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                />
              ) : item.state === "active" ? (
                <span aria-hidden className="s02-breathe size-1.5 shrink-0 rounded-full bg-rx-sky" />
              ) : (
                <Circle size={11} weight="light" aria-hidden className="shrink-0 text-muted-foreground/60" />
              )}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              <span className="font-dotmatrix text-[0.62rem] tracking-wide uppercase">{item.state}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  )
}

export { RunProgress }
