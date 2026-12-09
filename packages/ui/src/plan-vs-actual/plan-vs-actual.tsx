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
  className,
}: {
  steps: PlanActualStep[]
  title?: string
  className?: string
}) {
  const maxVal = Math.max(
    1,
    ...steps.map((s) => Math.max(s.plannedSeconds, s.actualSeconds)),
  )
  const totalPlanned = steps.reduce((sum, s) => sum + s.plannedSeconds, 0)
  const totalActual = steps.reduce((sum, s) => sum + s.actualSeconds, 0)
  const delta = totalActual - totalPlanned

  return (
    <section
      data-slot="plan-vs-actual"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          ETA {totalActual}s vs {totalPlanned}s{" "}
          <span className="text-foreground">
            ({delta >= 0 ? `+${delta}s` : `${delta}s`})
          </span>
        </p>
      </div>

      <div className="grid gap-3">
        {steps.map((step) => {
          const plannedPct = (step.plannedSeconds / maxVal) * 100
          const actualPct = (step.actualSeconds / maxVal) * 100
          const overrun = step.actualSeconds > step.plannedSeconds
          return (
            <div key={step.id} className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="truncate text-foreground">{step.label}</span>
                <span className="shrink-0 font-dotmatrix text-muted-foreground tabular-nums">
                  {step.actualSeconds}s / {step.plannedSeconds}s
                  {overrun ? " · OVER" : ""}
                </span>
              </div>
              <div className="relative h-4 rounded bg-muted/35">
                {/* Dashed planned ghost */}
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 rounded border border-dashed border-muted-foreground/45"
                  style={{ width: `${plannedPct}%` }}
                />
                {/* Solid actual bar */}
                <div
                  className={cn(
                    "absolute top-1 bottom-1 left-0 rounded-[3px] transition-[width] duration-500 ease-[var(--ease-smooth)]",
                    overrun ? "bg-foreground" : "bg-foreground/65",
                  )}
                  style={{
                    width: `${actualPct}%`,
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
    </section>
  )
}

export { PlanVsActual }
export type { PlanActualStep }
