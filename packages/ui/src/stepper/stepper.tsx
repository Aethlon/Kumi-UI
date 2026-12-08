import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/* Stepper — active/done at full foreground, upcoming muted; hairline rail only. */

interface StepperProps {
  steps: string[]
  current: number
  className?: string
}

function Stepper({ steps, current, className }: StepperProps) {
  return (
    <ol className={cn("flex flex-col gap-4", className)}>
      {steps.map((step, index) => {
        const done = index < current
        const active = index === current
        return (
          <li key={step} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "relative flex size-6 items-center justify-center rounded-full font-dotmatrix text-xs",
                  done && "bg-muted text-muted-foreground",
                  active && "bg-muted text-foreground",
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
                  <CheckIcon className="relative size-3 s02-check-pop" />
                ) : (
                  <span className="relative">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </span>
              {index < steps.length - 1 ? (
                <span className="mt-1 w-px flex-1 bg-border/40" />
              ) : null}
            </div>
            <span
              className={cn(
                "pt-1 text-sm font-normal",
                active
                  ? "text-foreground"
                  : done
                    ? "text-muted-foreground"
                    : "text-muted-foreground/50",
              )}
            >
              {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
