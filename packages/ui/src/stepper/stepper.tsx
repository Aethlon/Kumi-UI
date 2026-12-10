import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/* Stepper — active/done at full foreground, upcoming muted; hairline rail only.
   The rail fills with a height tween as steps complete. */

interface StepperProps {
  steps: string[]
  current: number
  className?: string
}

function Stepper({ steps, current, className }: StepperProps) {
  const activeIndex = Math.min(Math.max(current, 0), Math.max(steps.length - 1, 0))

  return (
    <ol className={cn("flex flex-col gap-4", className)} aria-label="Progress steps">
      {steps.map((step, index) => {
        const done = index < activeIndex
        const active = index === activeIndex
        const state = done ? "done" : active ? "active" : "upcoming"
        return (
          <li
            key={step}
            data-state={state}
            aria-current={active ? "step" : undefined}
            className="flex min-w-0 gap-3"
          >
            <div className="relative flex flex-col items-center">
              <span
                className={cn(
                  "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full font-dotmatrix text-xs transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  done && "bg-muted text-muted-foreground",
                  active && "bg-muted text-foreground ring-1 ring-brand/30",
                  !done && !active && "text-muted-foreground/50",
                )}
              >
                {active ? (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-brand/10 s02-breathe"
                  />
                ) : null}
                {done ? (
                  <CheckIcon className="relative size-3 s02-check-pop text-rx-emerald" />
                ) : (
                  <span
                    key={active ? "active" : "upcoming"}
                    className="relative [animation:s02-item-in_240ms_var(--ease-snappy)]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </span>
              {/* Center-to-center rail: node is size-6 (center 12px down, centered by items-center); +1rem crosses the gap-4 between rows. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  data-connector
                  className="absolute top-3 left-1/2 h-[calc(100%+1rem)] w-px -translate-x-1/2 overflow-hidden bg-border/40"
                >
                  <span
                    data-rail={done ? "filled" : "empty"}
                    className={cn(
                      "absolute inset-x-0 top-0 bg-brand/60 transition-[height] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      done ? "h-full" : "h-0",
                    )}
                  />
                </span>
              ) : null}
            </div>
            <span
              className={cn(
                "min-w-0 pt-1 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                active
                  ? "text-foreground"
                  : done
                    ? "text-muted-foreground"
                    : "text-muted-foreground/50",
              )}
            >
              {step}
              <span className="sr-only">
                {done ? " (completed)" : active ? " (current step)" : " (upcoming)"}
              </span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
