import * as React from "react"
import { Check, ArrowRight } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface SwimlaneStep {
  id: string
  lane: string
  label: string
  kind?: "task" | "approval" | "handoff"
  detail?: string
}

function HandoffSwimlanes({
  lanes,
  steps,
  title = "Execution swimlanes",
  onApprove,
  className,
}: {
  lanes: string[]
  steps: SwimlaneStep[]
  title?: string
  onApprove?: (stepId: string) => void
  className?: string
}) {
  const [approved, setApproved] = React.useState<Record<string, boolean>>({})

  return (
    <section
      data-slot="handoff-swimlanes"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {lanes.length} LANES · {steps.length} EVENTS
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[460px] grid gap-2">
          {lanes.map((lane) => {
            const laneSteps = steps.filter((s) => s.lane === lane)
            return (
              <div
                key={lane}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 rounded-xl bg-muted/35 p-2.5"
              >
                <span className="truncate font-dotmatrix text-xs text-foreground">
                  {lane}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {laneSteps.map((step, idx) => {
                    const isGate = step.kind === "approval"
                    const isApproved = Boolean(approved[step.id])
                    return (
                      <React.Fragment key={step.id}>
                        {idx > 0 ? (
                          <ArrowRight size={12} weight="light" className="text-muted-foreground" aria-hidden />
                        ) : null}
                        {isGate ? (
                          <Button
                            size="xs"
                            variant={isApproved ? "secondary" : "default"}
                            onClick={() => {
                              setApproved((prev) => ({ ...prev, [step.id]: true }))
                              onApprove?.(step.id)
                            }}
                            className="gap-1.5"
                          >
                            {isApproved ? <Check size={12} weight="light" aria-hidden /> : null}
                            {isApproved ? `${step.label} · OK` : `Approve: ${step.label}`}
                          </Button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-card px-2.5 py-1 text-xs text-foreground shadow-[var(--shadow-surface)]">
                            {step.label}
                          </span>
                        )}
                      </React.Fragment>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { HandoffSwimlanes }
export type { SwimlaneStep }
