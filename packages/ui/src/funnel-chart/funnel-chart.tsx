import * as React from "react"

import { cn } from "@kumi/utils"

interface FunnelStage {
  label: string
  value: number
}

function FunnelChart({
  stages,
  className,
}: {
  stages: FunnelStage[]
  className?: string
}) {
  const max = Math.max(...stages.map((stage) => stage.value), 1)
  const [mounted, setMounted] = React.useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const summary =
    stages.length === 0
      ? "Funnel chart. No stages yet."
      : `Funnel chart. ${stages.length} stages from ${stages[0].label} ${stages[0].value.toLocaleString("en-US")} to ${stages[stages.length - 1].label} ${stages[stages.length - 1].value.toLocaleString("en-US")}.`

  return (
    <div
      data-slot="funnel-chart"
      role="figure"
      aria-label={summary}
      data-mounted={mounted || undefined}
      className={cn("flex w-full max-w-md flex-col gap-1.5", className)}
    >
      {stages.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No funnel stages yet.</p>
      ) : (
        stages.map((stage, index) => {
          const width = Math.max(12, (stage.value / max) * 100)
          const conversion =
            index > 0 && stages[index - 1].value > 0
              ? Math.round((stage.value / stages[index - 1].value) * 100)
              : null
          return (
            <div key={stage.label} className="grid gap-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-normal text-foreground">{stage.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {stage.value.toLocaleString("en-US")}
                  {conversion !== null ? (
                    <span className="text-brand tabular-nums"> · {conversion}%</span>
                  ) : null}
                </span>
              </div>
              <div
                data-slot="funnel-chart-bar"
                className="mx-auto h-7 rounded-md transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{
                  width: `${mounted ? width : 0}%`,
                  backgroundColor: `color-mix(in srgb, var(--brand) ${88 - index * 13}%, transparent)`,
                  transitionDelay: `${Math.min(index * 50, 200)}ms`,
                }}
              />
            </div>
          )
        })
      )}
    </div>
  )
}

export { FunnelChart }
export type { FunnelStage }
