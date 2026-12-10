import * as React from "react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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
  const current = steps.length === 0 ? 0 : Math.min(Math.max(0, step ?? internal), steps.length - 1)
  const isLast = steps.length > 0 && current === steps.length - 1

  function go(next: number) {
    if (steps.length === 0) return
    const clamped = Math.min(Math.max(0, next), steps.length - 1)
    if (step === undefined) setInternal(clamped)
    onStepChange?.(clamped)
  }

  return (
    <div
      data-slot="wizard"
      data-step={current}
      className={cn("flex w-full max-w-lg flex-col gap-5 rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]", className)}
    >
      <ol className="flex min-w-0 items-center gap-2" aria-label="Progress">
        {steps.map((item, index) => {
          const done = index < current
          const active = index === current
          return (
            <li
              key={item.title}
              aria-current={active ? "step" : undefined}
              data-state={done ? "done" : active ? "active" : "upcoming"}
              className="flex min-w-0 items-center gap-2"
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full font-dotmatrix text-[0.65rem] transition-[background-color,color,transform,box-shadow] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  done && "bg-rx-emerald/14 text-rx-emerald ring-1 ring-rx-emerald/30",
                  active && "bg-brand text-brand-foreground shadow-[0_0_0_3px_color-mix(in_srgb,var(--brand)_18%,transparent)]",
                  !done && !active && "bg-muted text-muted-foreground",
                )}
              >
                {done ? (
                  <CheckIcon className="s02-check-pop size-3" />
                ) : active ? (
                  <span key={current} className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none">
                    {index + 1}
                  </span>
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "truncate text-sm transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  active ? "font-normal text-foreground" : "font-normal text-muted-foreground",
                )}
              >
                {item.title}
              </span>
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  data-connector={done ? "filled" : active ? "active" : "empty"}
                  className={cn(
                    "mx-1 h-px w-6 shrink-0 transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    done ? "bg-rx-emerald/60" : active ? "bg-brand" : "bg-border",
                  )}
                />
              ) : null}
            </li>
          )
        })}
      </ol>
      <div className="min-h-24">
        <div
          key={current}
          data-motion="step-swap"
          className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {children(current)}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Button
          variant="ghost"
          size="sm"
          disabled={current === 0}
          onClick={() => go(current - 1)}
          className="min-h-11 sm:min-h-7"
        >
          Back
        </Button>
        <span className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <span
            key={current}
            className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            STEP {current + 1} / {steps.length}
          </span>
        </span>
        {isLast ? (
          <Button size="sm" onClick={() => onComplete?.()} className="min-h-11 sm:min-h-7">
            Finish
          </Button>
        ) : (
          <Button size="sm" onClick={() => go(current + 1)} className="min-h-11 sm:min-h-7">
            Next
          </Button>
        )}
      </div>
    </div>
  )
}

export { Wizard }
export type { WizardStep }
