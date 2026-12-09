import * as React from "react"
import { ArrowCounterClockwise, Check, Play } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface ProgressTrackerStep {
  id: string
  label: string
  detail?: string
}

function ProgressTracker({
  steps,
  title = "Workspace setup",
  className,
}: {
  steps: ProgressTrackerStep[]
  title?: string
  className?: string
}) {
  const [completed, setCompleted] = React.useState(2)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setCompleted((c) => {
        if (c >= steps.length) {
          setPlaying(false)
          return c
        }
        return c + 1
      })
    }, 650)
    return () => window.clearInterval(timer)
  }, [playing, steps.length])

  const pct = steps.length > 0 ? Math.round((completed / steps.length) * 100) : 0

  return (
    <section
      data-slot="progress-tracker"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-micro">{title}</p>
          <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {completed}/{steps.length} · {pct}%
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label="Reset progress"
            onClick={() => {
              setPlaying(false)
              setCompleted(0)
            }}
          >
            <ArrowCounterClockwise size={13} weight="light" />
          </Button>
          <Button
            size="xs"
            variant="secondary"
            onClick={() => {
              if (completed >= steps.length) setCompleted(0)
              setPlaying((p) => !p)
            }}
            className="gap-1"
          >
            <Play size={12} weight="light" aria-hidden />
            {playing ? "Pause" : "Auto play"}
          </Button>
        </div>
      </div>

      <Progress value={pct} aria-label={`${pct}% completed`} />

      <ol className="grid gap-1.5">
        {steps.map((step, idx) => {
          const done = idx < completed
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => setCompleted(done ? idx : idx + 1)}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg bg-muted/35 px-3 py-2 text-left transition-colors hover:bg-muted/55 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-md transition-colors duration-200",
                    done
                      ? "bg-foreground text-background"
                      : "bg-card text-transparent shadow-[var(--shadow-surface)]",
                  )}
                >
                  <Check size={12} weight="bold" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-sm",
                      done ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    {step.label}
                  </span>
                  {step.detail ? (
                    <span className="block truncate text-xs text-muted-foreground/80">
                      {step.detail}
                    </span>
                  ) : null}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export { ProgressTracker }
export type { ProgressTrackerStep }
