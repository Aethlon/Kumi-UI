import * as React from "react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent, CardHeader } from "../card/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty/empty"
import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type AgentInboxKind = "approval" | "question" | "error"

interface AgentInboxItem {
  id: string
  title: string
  detail?: string
  time?: string
  kind?: AgentInboxKind
}

/* Kind reuses the status dots (brand / busy / error) and its label travels
   with the dot for assistive tech. */
const KIND_STATUS: Record<AgentInboxKind, Status> = {
  approval: "online",
  question: "busy",
  error: "error",
}

const KIND_LABEL: Record<AgentInboxKind, string> = {
  approval: "Approval needed",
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

  const decided = items.filter((item) => item.id in decisions).length
  const pending = items.length - decided

  function decide(id: string, approved: boolean) {
    setDecisions((current) => ({ ...current, [id]: approved }))
    setSelectedId(null)
    onDecide?.(id, approved)
  }

  function undo(id: string) {
    setDecisions((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
    setSelectedId(id)
  }

  return (
    <Card data-slot="agent-inbox" size="sm" className={cn("w-full max-w-lg", className)}>
      <CardHeader>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">{title}</p>
          <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
            {pending} PENDING
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {items.length > 0 ? (
          <Progress
            value={(decided / items.length) * 100}
            aria-label={`${decided} of ${items.length} handled`}
          />
        ) : null}

        {items.length === 0 ? (
          <Empty className="border-0 py-4">
            <EmptyHeader>
              <EmptyTitle>Inbox clear</EmptyTitle>
              <EmptyDescription>Nothing needs you right now.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="grid gap-1.5">
            {items.map((item) => {
              const kind = item.kind ?? "approval"
              const decision = decisions[item.id]

              if (decision !== undefined) {
                return (
                  <li
                    key={item.id}
                    data-state={decision ? "approved" : "rejected"}
                    className="s02-pop-in flex items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
                  >
                    {decision ? (
                      <CheckIcon className="size-4 shrink-0 text-brand" />
                    ) : (
                      <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
                    )}
                    <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                      {decision ? "Approved" : "Rejected"} · {item.title}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => undo(item.id)}
                      className="shrink-0 gap-1 text-muted-foreground"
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
                    "rounded-xl transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                    selected ? "bg-muted/50" : "hover:bg-muted/30",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-label={`${KIND_LABEL[kind]}: ${item.title}`}
                    onClick={() => setSelectedId(selected ? null : item.id)}
                    className="flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <StatusIndicator
                      status={KIND_STATUS[kind]}
                      label={KIND_LABEL[kind]}
                      showLabel={false}
                      className="mt-1.5 shrink-0 [&>span:first-child]:size-1.5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-normal text-foreground">
                        {item.title}
                      </span>
                      {item.detail ? (
                        <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">
                          {item.detail}
                        </span>
                      ) : null}
                    </span>
                    {item.time ? (
                      <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                        {item.time}
                      </span>
                    ) : null}
                  </button>

                  {selected ? (
                    <div className="s02-pop-in flex items-center gap-2 px-3 pb-3 pl-[2.125rem]">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => decide(item.id, false)}
                      >
                        Reject
                      </Button>
                      <Button size="sm" className="flex-1" onClick={() => decide(item.id, true)}>
                        <CheckIcon />
                        Approve
                      </Button>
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
export type { AgentInboxItem, AgentInboxKind }
