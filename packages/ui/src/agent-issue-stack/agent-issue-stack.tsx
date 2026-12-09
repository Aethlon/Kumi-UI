import * as React from "react"
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface AgentIssueItem {
  id: string
  title: string
  kind: "bug" | "perf" | "security"
  priority: "P0" | "P1" | "P2"
  agent: string
  pr?: string
  usersAffected?: number
}

function AgentIssueStack({
  issues: initialIssues,
  title = "Agent findings",
  onDismiss,
  className,
}: {
  issues: AgentIssueItem[]
  title?: string
  onDismiss?: (id: string) => void
  className?: string
}) {
  const [issues, setIssues] = React.useState(initialIssues)
  const [index, setIndex] = React.useState(0)

  const current = issues[index]

  function step(delta: number) {
    if (!issues.length) return
    setIndex((currentIndex) => (currentIndex + delta + issues.length) % issues.length)
  }

  function dismissCurrent() {
    if (!current) return
    onDismiss?.(current.id)
    setIssues((list) => {
      const next = list.filter((item) => item.id !== current.id)
      setIndex((curr) => Math.min(curr, Math.max(0, next.length - 1)))
      return next
    })
  }

  return (
    <section
      data-slot="agent-issue-stack"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div className="flex items-center gap-1">
          <span className="mr-1 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {issues.length ? `${index + 1} / ${issues.length}` : "0 / 0"}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={issues.length < 2}
            onClick={() => step(-1)}
            aria-label="Previous issue"
          >
            <CaretLeft size={14} weight="light" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={issues.length < 2}
            onClick={() => step(1)}
            aria-label="Next issue"
          >
            <CaretRight size={14} weight="light" />
          </Button>
        </div>
      </div>

      {current ? (
        <div className="relative pb-2">
          {issues.length > 1 ? (
            <div
              aria-hidden
              className="mx-3 h-2 translate-y-1 rounded-t-lg bg-muted/40"
            />
          ) : null}
          <div
            key={current.id}
            className="s02-pop-in flex flex-col gap-3 rounded-xl bg-muted/55 p-3.5 shadow-[var(--shadow-surface)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="default" className="font-dotmatrix text-[0.65rem]">
                  {current.priority}
                </Badge>
                <Badge variant="outline" className="font-dotmatrix text-[0.65rem] uppercase">
                  {current.kind}
                </Badge>
                {current.pr ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    {current.pr}
                  </span>
                ) : null}
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={dismissCurrent}
                aria-label={`Dismiss ${current.title}`}
              >
                <X size={13} weight="light" />
              </Button>
            </div>
            <p className="text-sm font-normal leading-snug text-foreground">
              {current.title}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
              <span>AGENT · {current.agent.toUpperCase()}</span>
              {current.usersAffected !== undefined ? (
                <span className="tabular-nums">
                  {current.usersAffected.toLocaleString()} USERS TOUCHED
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl bg-muted/35 px-3 py-4 text-xs text-muted-foreground">
          <span>Issue stack clear</span>
          <Button variant="ghost" size="xs" onClick={() => setIssues(initialIssues)}>
            Restore
          </Button>
        </div>
      )}
    </section>
  )
}

export { AgentIssueStack }
export type { AgentIssueItem }
