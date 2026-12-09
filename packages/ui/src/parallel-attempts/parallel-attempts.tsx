import * as React from "react"
import { Trophy } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface ParallelAttempt {
  id: string
  model: string
  progress: number
  score?: number
  latency?: string
  winner?: boolean
  summary?: string
}

function ParallelAttempts({
  attempts,
  title = "Parallel attempts",
  onSelectWinner,
  className,
}: {
  attempts: ParallelAttempt[]
  title?: string
  onSelectWinner?: (id: string) => void
  className?: string
}) {
  const [winnerId, setWinnerId] = React.useState<string | null>(
    () =>
      attempts.find((a) => a.winner)?.id ??
      [...attempts].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0]?.id ??
      null,
  )

  return (
    <section
      data-slot="parallel-attempts"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {attempts.length} CANDIDATES
        </span>
      </div>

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
                  "flex w-full flex-col gap-2 rounded-xl p-3 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isWinner
                    ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-dotmatrix text-xs text-foreground">
                      {attempt.model}
                    </span>
                    {isWinner ? (
                      <Badge variant="default" className="gap-1 font-dotmatrix text-[0.6rem]">
                        <Trophy size={10} weight="light" aria-hidden />
                        PICKED
                      </Badge>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {attempt.latency ? <span>{attempt.latency}</span> : null}
                    {attempt.score !== undefined ? (
                      <span className="text-foreground">{attempt.score.toFixed(2)}</span>
                    ) : (
                      <span>{pct}%</span>
                    )}
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-background/80">
                  <div
                    className={cn(
                      "h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)]",
                      isWinner ? "bg-foreground" : "bg-foreground/45",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {attempt.summary ? (
                  <p className="text-xs text-muted-foreground">{attempt.summary}</p>
                ) : null}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { ParallelAttempts }
export type { ParallelAttempt }
