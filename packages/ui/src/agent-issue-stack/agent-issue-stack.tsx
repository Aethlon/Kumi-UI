import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
  LayersIcon as Stack,
  XIcon as X,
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

interface AgentIssueItem {
  id: string
  title: string
  kind: "bug" | "perf" | "security"
  priority: "P0" | "P1" | "P2"
  agent: string
  pr?: string
  usersAffected?: number
}

/* Priority and kind are carried on the chip indicator, with the word printed. */
const PRIORITY_TONE: Record<AgentIssueItem["priority"], string> = {
  P0: "bg-rx-rose/12 ring-1 ring-rx-rose/35",
  P1: "bg-rx-amber/12 ring-1 ring-rx-amber/35",
  P2: "bg-rx-sky/12 ring-1 ring-rx-sky/30",
}

const KIND_DOT: Record<AgentIssueItem["kind"], string> = {
  bug: "bg-rx-rose",
  perf: "bg-rx-amber",
  security: "bg-rx-violet",
}

function AgentIssueStack({
  issues: initialIssues,
  title = "Agent findings",
  subtitle,
  showTelemetry = true,
  onDismiss,
  className,
}: {
  issues: AgentIssueItem[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onDismiss?: (id: string) => void
  className?: string
}) {
  const [issues, setIssues] = React.useState(initialIssues)
  const [index, setIndex] = React.useState(0)

  const current = issues[index]
  const p0Count = issues.filter((i) => i.priority === "P0").length
  const usersTotal = issues.reduce((sum, i) => sum + (i.usersAffected ?? 0), 0)

  function step(delta: number) {
    if (issues.length < 2) return
    setIndex((curr) => (curr + delta + issues.length) % issues.length)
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
    <AgentSurface
      data-slot="agent-issue-stack"
      aria-label={title}
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<Stack size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1">
            <AgentStatusPill
              status={issues.length === 0 ? "done" : p0Count > 0 ? "waiting" : "running"}
              label={issues.length ? `${index + 1} of ${issues.length}` : "Cleared"}
            />
            <Button
              variant="ghost"
              size="icon-xs"
              disabled={issues.length < 2}
              onClick={() => step(-1)}
              aria-label="Previous issue"
              className="max-sm:size-11"
            >
              <CaretLeft size={13} weight="light" />
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              disabled={issues.length < 2}
              onClick={() => step(1)}
              aria-label="Next issue"
              className="max-sm:size-11"
            >
              <CaretRight size={13} weight="light" />
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            {
              label: "Open",
              value: (
                <span key={`open-${issues.length}`} className="s02-pop-in inline-block tabular-nums">
                  {issues.length}
                </span>
              ),
            },
            {
              label: "P0",
              value: (
                <span key={`p0-${p0Count}`} className="s02-pop-in inline-block tabular-nums">
                  {p0Count}
                </span>
              ),
            },
            { label: "Impacted", value: usersTotal > 0 ? usersTotal.toLocaleString() : "—" },
          ]}
        />
      ) : null}

      {current ? (
        <div className="relative pt-1 pb-1">
          {issues.length > 2 ? (
            <div
              aria-hidden
              className="s02-pop-in mx-5 h-1.5 rounded-t-md border-t border-x border-border/20 bg-muted/25 transition-[height,opacity] duration-300 ease-[var(--ease-smooth)]"
            />
          ) : null}
          {issues.length > 1 ? (
            <div
              aria-hidden
              className="s02-pop-in mx-2.5 h-2 rounded-t-lg border-t border-x border-border/30 bg-muted/40 transition-[height,opacity] duration-300 ease-[var(--ease-smooth)]"
            />
          ) : null}

          <div
            key={current.id}
            data-issue-id={current.id}
            className="s02-pop-in flex flex-col gap-3 rounded-xl bg-muted/55 p-3.5 shadow-[var(--shadow-surface)] motion-reduce:animate-none"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-foreground",
                    PRIORITY_TONE[current.priority],
                  )}
                >
                  {current.priority}
                </span>
                <Badge variant="outline" className="gap-1 font-dotmatrix text-[0.65rem] uppercase">
                  <span aria-hidden className={cn("size-1.5 rounded-full", KIND_DOT[current.kind])} />
                  {current.kind}
                </Badge>
                {current.pr ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">{current.pr}</span>
                ) : null}
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={dismissCurrent}
                aria-label={`Dismiss ${current.title}`}
                className="max-sm:size-11"
              >
                <X size={13} weight="light" />
              </Button>
            </div>

            <p className="text-sm font-normal leading-snug text-foreground">{current.title}</p>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/25 pt-2.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <AgentMark name={current.agent} size="sm" />
                {current.agent.toUpperCase()}
              </span>
              {current.usersAffected !== undefined ? (
                <span className="tabular-nums">
                  {current.usersAffected.toLocaleString()} USERS TOUCHED
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="s02-pop-in flex items-center justify-between rounded-xl bg-muted/35 px-3 py-4 text-xs text-muted-foreground motion-reduce:animate-none">
          <span>Issue stack clear</span>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              setIssues(initialIssues)
              setIndex(0)
            }}
            className="gap-1"
          >
            <ArrowCounterClockwise size={12} weight="light" aria-hidden />
            Restore
          </Button>
        </div>
      )}
    </AgentSurface>
  )
}

export { AgentIssueStack }
export type { AgentIssueItem }
