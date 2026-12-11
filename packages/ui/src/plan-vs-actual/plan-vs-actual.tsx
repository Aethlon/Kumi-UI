import * as React from "react"
import { GaugeIcon as Gauge } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface PlanActualStep {
  id: string
  label: string
  plannedSeconds: number
  actualSeconds: number
}

function PlanVsActual({
  steps,
  title = "Plan vs actual",
  subtitle,
  showTelemetry = true,
  className,
}: {
  steps: PlanActualStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [mounted, setMounted] = React.useState(false)

  /* Bars grow from zero once on mount; the final state is always the data. */
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const maxVal = Math.max(
    1,
    ...steps.map((s) => Math.max(s.plannedSeconds, s.actualSeconds)),
  )
  const totalPlanned = steps.reduce((sum, s) => sum + s.plannedSeconds, 0)
  const totalActual = steps.reduce((sum, s) => sum + s.actualSeconds, 0)
  const delta = totalActual - totalPlanned
  const overruns = steps.filter((s) => s.actualSeconds > s.plannedSeconds).length

  return (
    <AgentSurface
      data-slot="plan-vs-actual"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Gauge size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={delta > 0 ? "waiting" : "done"}
            label={delta >= 0 ? `+${delta}s variance` : `${delta}s ahead`}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Planned", value: `${totalPlanned}s` },
            { label: "Actual", value: `${totalActual}s` },
            { label: "Delta", value: delta >= 0 ? `+${delta}s` : `${delta}s` },
            { label: "Overruns", value: overruns },
          ]}
        />
      ) : null}

      <div className="grid gap-3">
        {steps.map((step, index) => {
          const plannedPct = (step.plannedSeconds / maxVal) * 100
          const actualPct = (step.actualSeconds / maxVal) * 100
          const overrun = step.actualSeconds > step.plannedSeconds
          const delay = Math.min(index * 60, 240)
          return (
            <div
              key={step.id}
              data-overrun={overrun || undefined}
              className="grid gap-1.5 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/25"
            >
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="truncate text-foreground">{step.label}</span>
                <span className="shrink-0 font-dotmatrix text-muted-foreground tabular-nums">
                  {step.actualSeconds}s / {step.plannedSeconds}s
                  {overrun ? " · OVER" : ""}
                </span>
              </div>
              <div
                role="meter"
                aria-label={`${step.label} actual duration`}
                aria-valuenow={step.actualSeconds}
                aria-valuemin={0}
                aria-valuemax={maxVal}
                aria-valuetext={`${step.actualSeconds} seconds actual, ${step.plannedSeconds} seconds planned`}
                className="relative h-4 overflow-hidden rounded bg-muted/35"
              >
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 rounded border border-dashed border-muted-foreground/45 transition-opacity duration-500 ease-[var(--ease-smooth)]"
                  style={{
                    width: `${plannedPct}%`,
                    opacity: mounted ? 1 : 0,
                    transitionDelay: mounted ? `${delay}ms` : undefined,
                  }}
                />
                <div
                  aria-hidden
                  className={cn(
                    "absolute top-1 bottom-1 left-0 rounded-[3px] transition-[width,background-color] duration-500 ease-[var(--ease-smooth)]",
                    overrun ? "bg-rx-rose" : "bg-rx-emerald",
                  )}
                  style={{
                    width: mounted ? `${actualPct}%` : "0%",
                    transitionDelay: mounted ? `${delay}ms` : undefined,
                    backgroundImage: overrun
                      ? "repeating-linear-gradient(-45deg, transparent, transparent 3px, color-mix(in srgb, var(--background) 32%, transparent) 3px, color-mix(in srgb, var(--background) 32%, transparent) 5px)"
                      : undefined,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </AgentSurface>
  )
}

export { PlanVsActual }
export type { PlanActualStep }
