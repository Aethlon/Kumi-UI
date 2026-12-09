import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent, CardHeader } from "../card/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty/empty"
import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type AgentInboxKind = "approval" | "question" | "error"
type AgentInboxFilter = "all" | "pending" | "handled"

interface AgentInboxItem {
  id: string
  title: string
  detail?: string
  time?: string
  kind?: AgentInboxKind
  agent?: string
}

const KIND_STATUS: Record<AgentInboxKind, Status> = {
  approval: "online",
  question: "busy",
  error: "error",
}

const KIND_LABEL: Record<AgentInboxKind, string> = {
  approval: "Approval",
  question: "Question",
  error: "Error",
}

function AgentInbox({
  items,
  title = "Needs you",
  onDecide,
  className,
}: {
  items: AgentInboxItem[]
  title?: string
  onDecide?: (id: string, approved: boolean) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [decisions, setDecisions] = React.useState<Record<string, boolean>>({})
  const [filter, setFilter] = React.useState<AgentInboxFilter>("all")

  const decided = items.filter((item) => item.id in decisions).length
  const pending = items.length - decided

  const visibleItems = React.useMemo(() => {
    if (filter === "pending") return items.filter((item) => !(item.id in decisions))
    if (filter === "handled") return items.filter((item) => item.id in decisions)
    return items
  }, [items, decisions, filter])

  function decide(id: string, approved: boolean) {
    const nextDecisions = { ...decisions, [id]: approved }
    setDecisions(nextDecisions)
    onDecide?.(id, approved)
    const nextPending = items.find(
      (item) => item.id !== id && !(item.id in nextDecisions),
    )
    setSelectedId(nextPending?.id ?? null)
  }

  function undo(id: string) {
    setDecisions((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
    setSelectedId(id)
  }

  function resetAll() {
    setDecisions({})
    setSelectedId(items[0]?.id ?? null)
    setFilter("all")
  }

  return (
    <Card
      data-slot="agent-inbox"
      size="sm"
      className={cn("w-full max-w-lg", className)}
    >
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-micro">{title}</p>
          <div className="flex items-center gap-2">
            {decided > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={resetAll}
                className="gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground"
              >
                <ArrowClockwise size={12} weight="light" aria-hidden />
                Reset
              </Button>
            ) : null}
            <Badge
              variant="outline"
              className="font-dotmatrix text-[0.65rem] tabular-nums"
            >
              {pending} PENDING
            </Badge>
          </div>
        </div>

        {items.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Inbox filter"
              className="inline-flex rounded-lg bg-muted/45 p-0.5"
            >
              {(
                [
                  { id: "all", label: "All", count: items.length },
                  { id: "pending", label: "Pending", count: pending },
                  { id: "handled", label: "Handled", count: decided },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-xs transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7",
                      active
                        ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {decided}/{items.length} HANDLED
            </span>
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {items.length > 0 ? (
          <Progress
            value={(decided / items.length) * 100}
            aria-label={`${decided} of ${items.length} handled`}
          />
        ) : null}

        {visibleItems.length === 0 ? (
          <Empty className="border-0 py-6">
            <EmptyHeader>
              <EmptyTitle>
                {items.length === 0 ? "Inbox clear" : "Nothing in this view"}
              </EmptyTitle>
              <EmptyDescription>
                {items.length === 0
                  ? "Nothing needs you right now."
                  : "Switch filters or undo a previous decision."}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="grid gap-1.5">
            {visibleItems.map((item) => {
              const kind = item.kind ?? "approval"
              const decision = decisions[item.id]

              if (decision !== undefined) {
                return (
                  <li
                    key={item.id}
                    data-state={decision ? "approved" : "rejected"}
                    className="s02-pop-in flex items-center gap-2.5 rounded-lg bg-muted/40 px-3 py-2.5"
                  >
                    {decision ? (
                      <CheckIcon className="size-4 shrink-0 text-foreground" />
                    ) : (
                      <OctagonXIcon className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                      <span className="text-foreground">
                        {decision ? "Approved" : "Rejected"}
                      </span>{" "}
                      · {item.title}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => undo(item.id)}
                      className="min-h-9 shrink-0 gap-1 text-muted-foreground hover:text-foreground sm:min-h-7"
                    >
                      <ChevronLeftIcon className="size-3.5" />
                      Undo
                    </Button>
                  </li>
                )
              }

              const selected = selectedId === item.id
              return (
                <li
                  key={item.id}
                  data-state={selected ? "selected" : "pending"}
                  className={cn(
                    "relative overflow-hidden rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                    selected
                      ? "bg-muted/55 shadow-[var(--shadow-surface)]"
                      : "bg-muted/20 hover:bg-muted/40",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-2.5 bottom-2.5 left-0 w-[2px] rounded-full bg-foreground transition-opacity duration-200 ease-[var(--ease-snappy)]",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-label={`${KIND_LABEL[kind]}: ${item.title}`}
                    onClick={() => setSelectedId(selected ? null : item.id)}
                    className="flex min-h-11 w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <StatusIndicator
                      status={KIND_STATUS[kind]}
                      label={KIND_LABEL[kind]}
                      showLabel={false}
                      className="mt-1.5 shrink-0 [&>span:first-child]:size-1.5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-snug font-normal text-foreground">
                        {item.title}
                      </span>
                      {item.detail && !selected ? (
                        <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">
                          {item.detail}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-0.5 pt-0.5">
                      {item.time ? (
                        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                          {item.time}
                        </span>
                      ) : null}
                      {item.agent ? (
                        <span className="font-dotmatrix text-[0.6rem] tracking-wider text-muted-foreground/80 uppercase">
                          {item.agent}
                        </span>
                      ) : null}
                    </span>
                  </button>

                  {selected ? (
                    <div className="s02-pop-in flex flex-col gap-3 px-3 pb-3 pl-7">
                      {item.detail ? (
                        <p className="text-xs leading-relaxed font-normal text-muted-foreground">
                          {item.detail}
                        </p>
                      ) : null}
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="min-h-10 flex-1 sm:min-h-8"
                          onClick={() => decide(item.id, false)}
                        >
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          className="min-h-10 flex-1 sm:min-h-8"
                          onClick={() => decide(item.id, true)}
                        >
                          <CheckIcon />
                          Approve
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export { AgentInbox }
export type { AgentInboxFilter, AgentInboxItem, AgentInboxKind }
