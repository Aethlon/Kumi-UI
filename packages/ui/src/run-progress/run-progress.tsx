import { Check, Circle } from "@phosphor-icons/react"

import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"
import { runProgressVariants, type RunProgressVariantProps } from "./run-progress.variants"
import type { RunProgressProps } from "./run-progress.types"

function clampPercent(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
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
  const done = stepsDone !== undefined ? Math.max(0, Math.trunc(stepsDone)) : undefined
  const total = stepsTotal !== undefined ? Math.max(0, Math.trunc(stepsTotal)) : undefined
  const status = percent >= 100 ? ("done" as const) : percent > 0 ? ("running" as const) : ("idle" as const)

  return (
    <section
      data-slot="run-progress"
      data-percent={percent}
      aria-label={title}
      className={cn(runProgressVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        title={title}
        subtitle={phase}
        right={<AgentStatusPill status={status} label={status === "done" ? "Complete" : status} />}
      />

      <div className="flex flex-wrap items-end justify-between gap-2">
        <p className="min-w-0 truncate text-sm font-normal text-foreground">{phase}</p>
        <p aria-live="polite" className="font-dotmatrix text-xl text-foreground tabular-nums">
          {percent}
          <span className="text-xs text-muted-foreground">%</span>
        </p>
      </div>

      <Progress
        value={percent}
        aria-label={`${phase}: ${percent}% complete`}
        className="[&_[data-slot=progress-indicator]]:bg-brand"
      />

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        <span>
          {total !== undefined && total > 0
            ? `STEP ${Math.min(done ?? 0, total)} / ${total}`
            : done !== undefined
              ? `STEP ${done}`
              : "NO STEPS YET"}
        </span>
        {etaLabel ? <span>{etaLabel}</span> : null}
      </div>

      {phases.length > 0 ? (
        <ol className="flex flex-col gap-1">
          {phases.map((item, index) => (
            <li
              key={item.id ?? `${item.label}-${index}`}
              data-phase-state={item.state}
              className={cn(
                "flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors duration-150 ease-[var(--ease-snappy)]",
                item.state === "active" ? "bg-muted/70 text-foreground" : "text-muted-foreground",
              )}
            >
              {item.state === "done" ? (
                <Check size={13} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
              ) : item.state === "active" ? (
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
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
