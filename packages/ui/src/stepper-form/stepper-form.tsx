import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Field } from "../field/field"
import { cn } from "@kumi/utils"

function StepperForm({
  onComplete,
  className,
}: {
  onComplete?: (values: { workspace: string; model: string }) => void
  className?: string
}) {
  const [step, setStep] = React.useState(0)
  const [workspace, setWorkspace] = React.useState("")
  const [model, setModel] = React.useState("Kumi-4.5 Sonnet")
  const [error, setError] = React.useState<string | undefined>()

  const steps = ["Workspace", "Model", "Confirm"]

  function next() {
    if (step === 0 && !workspace.trim()) {
      setError("Workspace name is required.")
      return
    }
    setError(undefined)
    if (step < 2) {
      setStep(step + 1)
    } else {
      setStep(3)
      onComplete?.({ workspace, model })
    }
  }

  return (
    <section
      data-slot="stepper-form"
      data-step={step}
      aria-label="Onboarding stepper form"
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        {steps.map((label, idx) => {
          const done = step > idx
          const current = step === idx
          return (
            <div key={label} className="flex flex-1 items-center gap-2">
              <span
                data-done={done || undefined}
                data-current={current || undefined}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-md font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  done
                    ? "bg-rx-emerald text-background"
                    : current
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {done ? <Check size={12} weight="light" aria-hidden /> : idx + 1}
                {done ? <span className="sr-only">completed</span> : null}
              </span>
              <span className={cn("truncate text-xs", current ? "text-foreground" : "text-muted-foreground")}>
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        <div
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={Math.min(step, 3)}
          className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            data-slot="stepper-form-progress"
            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${Math.min(step, 3) * (100 / 3)}%` }}
          />
        </div>
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
          STEP {Math.min(step + 1, 3)} OF 3
        </span>
      </div>

      {step === 0 ? (
        <div className="s02-pop-in">
          <Field label="Workspace name" error={error}>
            <Input
              value={workspace}
              onChange={(e) => {
                setWorkspace(e.target.value)
                if (error) setError(undefined)
              }}
              placeholder="e.g. aethlon-ops"
              aria-invalid={error ? true : undefined}
            />
          </Field>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="s02-pop-in grid gap-1.5">
          <p className="text-micro">Default routing model</p>
          {["Kumi-4.5 Sonnet", "Kumi-4.5 Haiku", "o3-reasoning"].map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={model === opt}
              onClick={() => setModel(opt)}
              className={cn(
                "min-h-11 touch-manipulation rounded-lg px-3 py-2 text-left text-xs transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                model === opt
                  ? "bg-foreground text-background"
                  : "bg-muted/40 text-foreground hover:bg-muted/65",
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : null}

      {step === 2 ? (
        <div className="s02-pop-in grid gap-1 rounded-xl bg-muted/40 p-3 text-xs">
          <p className="text-micro">Summary</p>
          <p className="mt-1 text-foreground">Workspace: {workspace}</p>
          <p className="text-muted-foreground">Model: {model}</p>
        </div>
      ) : null}

      {step >= 3 ? (
        <div className="s02-pop-in flex items-center justify-between rounded-xl bg-muted/40 px-3 py-3 text-xs">
          <span className="inline-flex items-center gap-2 text-foreground">
            <Check size={14} weight="light" aria-hidden />
            Workspace provisioned
          </span>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => {
              setStep(0)
              setWorkspace("")
            }}
          >
            Start over
          </Button>
        </div>
      ) : (
        <div className="flex justify-between gap-2">
          <Button
            size="sm"
            variant="ghost"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Back
          </Button>
          <Button size="sm" onClick={next}>
            {step === 2 ? "Finish" : "Continue"}
          </Button>
        </div>
      )}
    </section>
  )
}

export { StepperForm }
