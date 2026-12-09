import * as React from "react"
import { Scales } from "@phosphor-icons/react"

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
  className,
}: {
  matches: JudgeMatch[]
  title?: string
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState(matches[0]?.id ?? "")
  const selected = matches.find((m) => m.id === selectedId) ?? matches[0]

  return (
    <section
      data-slot="judge-bracket"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {matches.length} MATCHES
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {matches.map((match) => {
          const isSelected = match.id === selected?.id
          return (
            <button
              key={match.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(match.id)}
              className={cn(
                "flex flex-col gap-2 rounded-xl p-3 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected
                  ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_28%,transparent)]"
                  : "bg-muted/35 hover:bg-muted/55",
              )}
            >
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                {match.round}
              </span>
              <div className="grid gap-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className={match.winner === "A" ? "text-foreground" : "text-muted-foreground"}>
                    {match.candidateA.name}
                  </span>
                  <span className="font-dotmatrix tabular-nums">
                    {match.candidateA.score}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={match.winner === "B" ? "text-foreground" : "text-muted-foreground"}>
                    {match.candidateB.name}
                  </span>
                  <span className="font-dotmatrix tabular-nums">
                    {match.candidateB.score}
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {selected ? (
        <div className="s02-pop-in grid gap-3 rounded-xl bg-muted/40 p-3.5">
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
                      <Badge variant="default" className="font-dotmatrix text-[0.6rem]">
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
    </section>
  )
}

export { JudgeBracket }
export type { JudgeMatch }
