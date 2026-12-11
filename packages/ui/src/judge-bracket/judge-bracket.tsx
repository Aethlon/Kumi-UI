import * as React from "react"
import { ScalesIcon as Scales } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface JudgeMatch {
  id: string
  round: string
  candidateA: { name: string; score: number; excerpt: string }
  candidateB: { name: string; score: number; excerpt: string }
  winner: "A" | "B"
  reason: string
}

function JudgeBracket({
  matches,
  title = "LLM judge bracket",
  subtitle,
  showTelemetry = true,
  selectedId: controlledId,
  defaultSelectedId,
  onSelectMatch,
  className,
}: {
  matches: JudgeMatch[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  /** Controlled selected match. Omit for uncontrolled (see defaultSelectedId). */
  selectedId?: string
  defaultSelectedId?: string
  onSelectMatch?: (match: JudgeMatch) => void
  className?: string
}) {
  const [internalId, setInternalId] = React.useState(
    defaultSelectedId ?? matches[0]?.id ?? "",
  )
  const selectedId = controlledId ?? internalId
  const selected = matches.find((m) => m.id === selectedId) ?? matches[0]

  function choose(match: JudgeMatch) {
    if (controlledId === undefined) setInternalId(match.id)
    onSelectMatch?.(match)
  }

  const winnerName = selected
    ? selected.winner === "A"
      ? selected.candidateA.name
      : selected.candidateB.name
    : "—"

  return (
    <AgentSurface
      data-slot="judge-bracket"
      data-selected-id={selected?.id}
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Scales size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status="done" label={`${matches.length} Matches`} />}
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Matches", value: matches.length },
            { label: "Round", value: selected?.round ?? "—" },
            { label: "Advances", value: winnerName },
          ]}
        />
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2">
        {matches.map((match) => {
          const isSelected = match.id === selected?.id
          return (
            <button
              key={match.id}
              type="button"
              aria-pressed={isSelected}
              data-match={match.id}
              onClick={() => choose(match)}
              className={cn(
                "flex min-h-11 flex-col gap-2 rounded-xl p-3 text-left transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                isSelected
                  ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                  : "bg-muted/35 hover:bg-muted/55",
              )}
            >
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                {match.round}
              </span>
              <div className="grid gap-1.5 text-xs">
                {(
                  [
                    { side: "A" as const, data: match.candidateA },
                    { side: "B" as const, data: match.candidateB },
                  ] as const
                ).map((entry) => {
                  const won = match.winner === entry.side
                  return (
                    <div key={entry.side} className="grid gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex min-w-0 items-center gap-1.5",
                            won ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {won ? (
                            <>
                              <span
                                aria-hidden
                                className="size-1.5 shrink-0 rounded-full bg-rx-emerald"
                              />
                              <span className="sr-only">Winner:</span>
                            </>
                          ) : null}
                          <span className="truncate">{entry.data.name}</span>
                        </span>
                        <span className="font-dotmatrix tabular-nums">
                          {entry.data.score}
                        </span>
                      </div>
                      <span aria-hidden className="h-1 overflow-hidden rounded-full bg-muted">
                        <span
                          className={cn(
                            "block h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                            won ? "bg-brand" : "bg-muted-foreground/40",
                          )}
                          style={{
                            width: `${Math.min(100, Math.max(0, (entry.data.score / 10) * 100))}%`,
                          }}
                        />
                      </span>
                    </div>
                  )
                })}
              </div>
            </button>
          )
        })}
      </div>

      {selected ? (
        <div
          key={selected.id}
          className="grid gap-3 rounded-xl bg-muted/40 p-3.5 motion-safe:s02-dialog-in"
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                { side: "A" as const, data: selected.candidateA },
                { side: "B" as const, data: selected.candidateB },
              ] as const
            ).map((entry) => {
              const won = selected.winner === entry.side
              return (
                <div
                  key={entry.side}
                  className={cn(
                    "rounded-lg p-2.5",
                    won ? "bg-card shadow-[var(--shadow-surface)]" : "bg-background/40 opacity-75",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 pb-1.5">
                    <span className="font-dotmatrix text-xs text-foreground">
                      {entry.data.name}
                    </span>
                    {won ? (
                      <Badge variant="default" className="font-dotmatrix text-[0.58rem]">
                        ADVANCES
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {entry.data.excerpt}
                  </p>
                </div>
              )
            })}
          </div>
          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <Scales size={14} weight="light" className="mt-0.5 shrink-0 text-foreground" aria-hidden />
            <span>{selected.reason}</span>
          </p>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { JudgeBracket }
export type { JudgeMatch }
