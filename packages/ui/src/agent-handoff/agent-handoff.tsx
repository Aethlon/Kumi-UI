import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface AgentHandoffStep {
  from: string
  to: string
  summary: string
  kept: string[]
  dropped?: string[]
  tokens?: string
}

function AgentHandoff({
  handoffs,
  title = "Context handoffs",
  className,
}: {
  handoffs: AgentHandoffStep[]
  title?: string
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const active = handoffs[activeIndex]

  return (
    <section
      data-slot="agent-handoff"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {handoffs.length} RELAYS
        </span>
      </div>

      <ol className="grid gap-1.5 sm:grid-cols-2">
        {handoffs.map((step, idx) => {
          const selected = idx === activeIndex
          return (
            <li key={`${step.from}-${step.to}-${idx}`}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/50",
                )}
              >
                <span className="flex min-w-0 items-center gap-1.5 text-xs text-foreground">
                  <span className="truncate font-dotmatrix">{step.from}</span>
                  <ArrowRight size={12} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
                  <span className="truncate font-dotmatrix">{step.to}</span>
                </span>
                {step.tokens ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {step.tokens}
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
      </ol>

      {active ? (
        <div className="s02-pop-in grid gap-3 rounded-xl bg-muted/40 p-3">
          <p className="text-sm font-normal text-foreground">{active.summary}</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <p className="text-micro mb-1.5">Carried forward ({active.kept.length})</p>
              <div className="flex flex-wrap gap-1">
                {active.kept.map((item) => (
                  <Badge key={item} variant="secondary" className="font-dotmatrix text-[0.65rem]">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-micro mb-1.5">
                Trimmed / dropped ({active.dropped?.length ?? 0})
              </p>
              {active.dropped?.length ? (
                <div className="flex flex-wrap gap-1">
                  {active.dropped.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="font-dotmatrix text-[0.65rem] text-muted-foreground line-through decoration-muted-foreground/50"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">None dropped</p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export { AgentHandoff }
export type { AgentHandoffStep }
