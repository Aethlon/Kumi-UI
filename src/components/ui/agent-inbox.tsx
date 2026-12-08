import * as React from "react"

import { Button } from "@/components/ui/button"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type AgentInboxKind = "approval" | "question" | "error"

interface AgentInboxItem {
  id: string
  title: string
  detail?: string
  time?: string
  kind?: AgentInboxKind
}

const KIND_DOT: Record<AgentInboxKind, string> = {
  approval: "bg-brand",
  question: "bg-rx-amber",
  error: "bg-rx-rose",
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

  const pending = items.filter((item) => !(item.id in decisions)).length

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
    <div
      data-slot="agent-inbox"
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">{pending} PENDING</p>
      </div>

      {items.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          Inbox clear — nothing needs you right now.
        </p>
      ) : (
        <ul className="grid gap-1.5">
          {items.map((item) => {
            const kind = item.kind ?? "approval"
            const decided = decisions[item.id]

            if (decided !== undefined) {
              const approved = decided
              return (
                <li
                  key={item.id}
                  data-state={approved ? "approved" : "rejected"}
                  className="flex items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
                >
                  {approved ? (
                    <CheckIcon className="size-4 shrink-0 text-brand" />
                  ) : (
                    <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
                  )}
                  <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                    {approved ? "Approved" : "Rejected"} · {item.title}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => undo(item.id)}
                    className="gap-1 text-muted-foreground"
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
                  "rounded-xl transition-colors duration-200 ease-[var(--ease-snappy)]",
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
                  <span
                    aria-hidden
                    className={cn("mt-1.5 size-2 shrink-0 rounded-full", KIND_DOT[kind])}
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
                  <div className="flex items-center gap-2 px-3 pb-3 pl-[2.125rem]">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => decide(item.id, false)}
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => decide(item.id, true)}
                    >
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
    </div>
  )
}

export { AgentInbox }
export type { AgentInboxItem, AgentInboxKind }
