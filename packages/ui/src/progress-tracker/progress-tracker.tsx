import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  ListChecksIcon as ListChecks,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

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

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
}

function ProgressTracker({
  steps,
  title = "Workspace setup",
  subtitle,
  showTelemetry = true,
  autoPlay = false,
  className,
}: {
  steps: ProgressTrackerStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  /** Start the calm auto-advance loop on mount (examples use this). */
  autoPlay?: boolean
  className?: string
}) {
  const [completed, setCompleted] = React.useState(autoPlay ? 0 : 2)
  const [playing, setPlaying] = React.useState(autoPlay)

  /* The loop owner can pause/resume through the prop without losing a manual
     pause: the effect only reacts when the prop actually changes. */
  React.useEffect(() => {
    setPlaying(autoPlay)
  }, [autoPlay])

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setCompleted((c) => {
        if (c >= steps.length) {
          if (autoPlay) return 0
          setPlaying(false)
          return c
        }
        return c + 1
      })
    }, autoPlay ? 600 : 650)
    return () => window.clearInterval(timer)
  }, [playing, steps.length, autoPlay])

  const pct = steps.length > 0 ? Math.round((completed / steps.length) * 100) : 0
  const settled = completed >= steps.length

  return (
    <AgentSurface
      data-slot="progress-tracker"
      data-playing={playing || undefined}
      aria-label={title}
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex flex-wrap items-center justify-end gap-1">
            <LiveValue
              value={
                <AgentStatusPill
                  status={settled ? "done" : playing ? "running" : "paused"}
                  label={`${pct}%`}
                />
              }
            />
            <Button
              size="icon-xs"
              variant="ghost"
              aria-label="Reset progress"
              onClick={() => {
                setPlaying(false)
                setCompleted(0)
              }}
              className="max-sm:size-11"
            >
              <ArrowCounterClockwise size={13} weight="light" />
            </Button>
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                if (settled) setCompleted(0)
                setPlaying((p) => !p)
              }}
              className="max-sm:min-h-11 gap-1"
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
            { label: "Done", value: <LiveValue value={`${completed}/${steps.length}`} /> },
            { label: "Progress", value: <LiveValue value={`${pct}%`} /> },
            { label: "Left", value: <LiveValue value={Math.max(0, steps.length - completed)} /> },
          ]}
        />
      ) : null}

      <Progress value={pct} aria-label={`${pct}% completed`} className="h-1" />
      <span aria-live="polite" className="sr-only">
        {completed} of {steps.length} steps complete
      </span>

      <ol className="s02-list-in grid gap-1.5">
        {steps.map((step, idx) => {
          const done = idx < completed
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => {
                  setPlaying(false)
                  setCompleted(done ? idx : idx + 1)
                }}
                className="flex min-h-11 w-full items-center gap-2.5 rounded-lg bg-muted/35 px-3 py-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted/55 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] active:bg-muted/65 motion-reduce:active:scale-100"
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-md transition-[background-color,color] duration-200 ease-[var(--ease-snappy)]",
                    done
                      ? "bg-rx-emerald/15 text-rx-emerald ring-1 ring-rx-emerald/25"
                      : "bg-card text-transparent shadow-[var(--shadow-surface)]",
                  )}
                >
                  <Check
                    key={done ? "done" : "pending"}
                    size={12}
                    weight="bold"
                    className={done ? "[animation:s02-check-pop_300ms_var(--ease-snappy)_both]" : undefined}
                  />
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
                  <span className="sr-only">{done ? "completed" : "not completed"}</span>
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
