import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  PlayIcon as Play,
  TrophyIcon as Trophy,
} from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface ParallelAttempt {
  id: string
  model: string
  progress: number
  score?: number
  latency?: string
  cost?: string
  winner?: boolean
  summary?: string
}

function ParallelAttempts({
  attempts: initialAttempts,
  title = "Parallel attempts",
  subtitle,
  showTelemetry = true,
  onSelectWinner,
  className,
}: {
  attempts: ParallelAttempt[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onSelectWinner?: (id: string) => void
  className?: string
}) {
  const [attempts, setAttempts] = React.useState(initialAttempts)
  const [winnerId, setWinnerId] = React.useState<string | null>(
    () =>
      initialAttempts.find((a) => a.winner)?.id ??
      [...initialAttempts].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0]?.id ??
      null,
  )
  const [racing, setRacing] = React.useState(false)

  React.useEffect(() => {
    if (!racing) return
    const timer = window.setInterval(() => {
      setAttempts((prev) => {
        const next = prev.map((a, i) => ({
          ...a,
          progress: Math.min(100, a.progress + (i === 0 ? 18 : i === 1 ? 15 : 22)),
        }))
        if (next.every((a) => a.progress >= 100)) setRacing(false)
        return next
      })
    }, 350)
    return () => window.clearInterval(timer)
  }, [racing])

  const picked = attempts.find((a) => a.id === winnerId)
  const settledCount = attempts.filter((a) => a.progress >= 100).length

  return (
    <AgentSurface
      data-slot="parallel-attempts"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={title} active={racing} size="sm" />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={racing ? "running" : "done"}
              label={racing ? "Racing" : `${settledCount}/${attempts.length} scored`}
            />
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                setAttempts((prev) => prev.map((a) => ({ ...a, progress: 12 })))
                setRacing(true)
              }}
              className="min-h-11 gap-1 active:scale-[0.98] sm:min-h-0"
            >
              {racing ? (
                <ArrowCounterClockwise size={11} weight="light" className="animate-spin" />
              ) : (
                <Play size={11} weight="fill" />
              )}
              Race
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Candidates", value: attempts.length },
            { label: "Picked", value: picked?.model ?? "—" },
            { label: "Top score", value: picked?.score?.toFixed(2) ?? "—" },
          ]}
        />
      ) : null}

      <ul className="grid gap-2">
        {attempts.map((attempt) => {
          const isWinner = attempt.id === winnerId
          const pct = Math.min(100, Math.max(0, attempt.progress))
          return (
            <li key={attempt.id}>
              <button
                type="button"
                aria-pressed={isWinner}
                onClick={() => {
                  setWinnerId(attempt.id)
                  onSelectWinner?.(attempt.id)
                }}
                className={cn(
                  "flex w-full flex-col gap-2 rounded-xl p-3 text-left transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isWinner
                    ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <AgentMark name={attempt.model} size="sm" active={pct < 100} />
                    <span className="truncate font-dotmatrix text-xs text-foreground">
                      {attempt.model}
                    </span>
                    {isWinner ? (
                      <Badge variant="default" className="gap-1 font-dotmatrix text-[0.6rem]">
                        <Trophy size={10} weight="light" aria-hidden />
                        BEST
                      </Badge>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {attempt.cost ? <span>{attempt.cost}</span> : null}
                    {attempt.latency ? <span>{attempt.latency}</span> : null}
                    <span className="text-foreground">
                      {pct >= 100 && attempt.score !== undefined ? attempt.score.toFixed(2) : `${pct}%`}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-background/80">
                  <div
                    className={cn(
                      "h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      isWinner ? "bg-foreground" : "bg-foreground/45",
                      pct < 100 && "shimmer-surface",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {attempt.summary ? (
                  <p className="truncate text-xs text-muted-foreground">{attempt.summary}</p>
                ) : null}
              </button>
            </li>
          )
        })}
      </ul>
    </AgentSurface>
  )
}

export { ParallelAttempts }
export type { ParallelAttempt }
