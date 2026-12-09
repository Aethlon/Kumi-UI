import * as React from "react"
import { ArrowCounterClockwise, Check, ListChecks, Pause, Play } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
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
  subtitle,
  showTelemetry = true,
  className,
}: {
  steps: ProgressTrackerStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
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
    <AgentSurface
      data-slot="progress-tracker"
      aria-label={title}
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1">
            <AgentStatusPill
              status={completed >= steps.length ? "done" : playing ? "running" : "paused"}
              label={`${pct}%`}
            />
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
              {playing ? <Pause size={12} weight="light" aria-hidden /> : <Play size={12} weight="light" aria-hidden />}
              {playing ? "Pause" : "Auto play"}
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Done", value: `${completed}/${steps.length}` },
            { label: "Progress", value: `${pct}%` },
            { label: "Left", value: Math.max(0, steps.length - completed) },
          ]}
        />
      ) : null}

      <Progress value={pct} aria-label={`${pct}% completed`} className="h-1" />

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
    </AgentSurface>
  )
}

export { ProgressTracker }
export type { ProgressTrackerStep }
