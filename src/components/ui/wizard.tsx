import * as React from "react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface WizardStep {
  title: string
  description?: string
}

function Wizard({
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  onComplete,
  children,
  className,
}: {
  steps: WizardStep[]
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  onComplete?: () => void
  children: (step: number) => React.ReactNode
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultStep)
  const current = Math.min(Math.max(0, step ?? internal), steps.length - 1)
  const isLast = current === steps.length - 1

  function go(next: number) {
    const clamped = Math.min(Math.max(0, next), steps.length - 1)
    if (step === undefined) setInternal(clamped)
    onStepChange?.(clamped)
  }

  return (
    <div
      data-slot="wizard"
      className={cn("flex w-full max-w-lg flex-col gap-5 rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]", className)}
    >
      <ol className="flex items-center gap-2" aria-label="Progress">
        {steps.map((item, index) => {
          const done = index < current
          const active = index === current
          return (
            <li key={item.title} className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full font-dotmatrix text-[0.65rem] transition-colors duration-300 ease-[var(--ease-smooth)]",
                  done && "bg-brand text-brand-foreground",
                  active && "bg-foreground text-background",
                  !done && !active && "bg-muted text-muted-foreground",
                )}
              >
                {done ? <CheckIcon className="size-3" /> : index + 1}
              </span>
              <span
                className={cn(
                  "truncate text-sm",
                  active ? "font-normal text-foreground" : "font-normal text-muted-foreground",
                )}
              >
                {item.title}
              </span>
              {index < steps.length - 1 ? (
                <span aria-hidden className={cn("mx-1 h-px w-6 shrink-0", done ? "bg-brand" : "bg-border")} />
              ) : null}
            </li>
          )
        })}
      </ol>
      <div className="min-h-24">{children(current)}</div>
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" disabled={current === 0} onClick={() => go(current - 1)}>
          Back
        </Button>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          STEP {current + 1} / {steps.length}
        </span>
        {isLast ? (
          <Button size="sm" onClick={() => onComplete?.()}>
            Finish
          </Button>
        ) : (
          <Button size="sm" onClick={() => go(current + 1)}>
            Next
          </Button>
        )}
      </div>
    </div>
  )
}

export { Wizard }
export type { WizardStep }
