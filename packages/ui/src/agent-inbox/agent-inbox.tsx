import * as React from "react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty/empty"
import { Progress } from "../progress/progress"
import {
  CheckIcon,
  ChevronLeftIcon,
  OctagonXIcon,
  ArrowClockwiseIcon as ArrowClockwise,
  ListIcon as ListBullets,
  LayoutGridIcon as SquaresFour,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

type AgentInboxKind = "approval" | "question" | "error"
type AgentInboxFilter = "all" | "pending" | "handled"
type AgentInboxView = "list" | "board"

interface AgentInboxItem {
  id: string
  title: string
  detail?: string
  time?: string
  kind?: AgentInboxKind
  agent?: string
  steps?: string[]
  touches?: string[]
}

interface AgentInboxLabels {
  title?: string
  all?: string
  pending?: string
  handled?: string
  approve?: string
  reject?: string
  undo?: string
  reset?: string
  clearTitle?: string
  clearDescription?: string
}

const KIND_LABEL: Record<AgentInboxKind, string> = {
  approval: "Approval",
  question: "Question",
  error: "Error",
}

/* Kind is carried on the indicator dot/rail; the word is always printed too. */
const KIND_DOT: Record<AgentInboxKind, string> = {
  approval: "bg-rx-sky",
  question: "bg-rx-violet",
  error: "bg-rx-rose",
}

function AgentInbox({
  items,
  title = "Needs you",
  subtitle,
  defaultView = "list",
  showTelemetry = true,
  labels,
  onDecide,
  className,
}: {
  items: AgentInboxItem[]
  title?: string
  subtitle?: string
  defaultView?: AgentInboxView
  showTelemetry?: boolean
  labels?: AgentInboxLabels
  onDecide?: (id: string, approved: boolean) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [decisions, setDecisions] = React.useState<Record<string, boolean>>({})
  const [filter, setFilter] = React.useState<AgentInboxFilter>("all")
  const [view, setView] = React.useState<AgentInboxView>(defaultView)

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
    <AgentSurface
      data-slot="agent-inbox"
      aria-label={labels?.title ?? title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={title} active={pending > 0} size="sm" />}
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <div
              role="group"
              aria-label="View layout"
              className="inline-flex rounded-lg bg-muted/50 p-0.5"
            >
              <button
                type="button"
                aria-pressed={view === "list"}
                aria-label="List view"
                onClick={() => setView("list")}
                className={cn(
                  "grid size-7 place-items-center rounded-md transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:size-11",
                  view === "list" ? "bg-card text-foreground shadow-[var(--shadow-surface)]" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <ListBullets size={13} weight="light" />
              </button>
              <button
                type="button"
                aria-pressed={view === "board"}
                aria-label="Board view"
                onClick={() => setView("board")}
                className={cn(
                  "grid size-7 place-items-center rounded-md transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:size-11",
                  view === "board" ? "bg-card text-foreground shadow-[var(--shadow-surface)]" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <SquaresFour size={13} weight="light" />
              </button>
            </div>
            <Badge
              variant="outline"
              className="font-dotmatrix text-[0.65rem] tabular-nums"
            >
              {pending} PENDING
            </Badge>
          </div>
        }
      />

      {showTelemetry && items.length > 0 ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Needs you", value: pending },
            { label: "Handled", value: `${decided}/${items.length}` },
            {
              label: "State",
              value: pending > 0 ? "Awaiting action" : "Queue clear",
            },
          ]}
        />
      ) : null}

      {items.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="max-w-full overflow-x-auto overscroll-contain">
            <div
              role="tablist"
              aria-label="Inbox filter"
              className="inline-flex rounded-lg bg-muted/45 p-0.5"
            >
              {(
                [
                  { id: "all", label: labels?.all ?? "All", count: items.length },
                  { id: "pending", label: labels?.pending ?? "Pending", count: pending },
                  { id: "handled", label: labels?.handled ?? "Handled", count: decided },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active || undefined}
                    onClick={() => setFilter(tab.id)}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-xs transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7 max-sm:min-h-11",
                      active
                        ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      key={tab.count}
                      className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
                    >
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {decided > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={resetAll}
              className="gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground"
            >
              <ArrowClockwise size={12} weight="light" aria-hidden />
              {labels?.reset ?? "Reset"}
            </Button>
          ) : null}
        </div>
      ) : null}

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
              {items.length === 0 ? (labels?.clearTitle ?? "Inbox clear") : "Nothing in this view"}
            </EmptyTitle>
            <EmptyDescription>
              {items.length === 0
                ? (labels?.clearDescription ?? "Nothing needs you right now.")
                : "Switch filters or undo a previous decision."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : view === "board" ? (
        <div key={filter} className="s02-list-in grid gap-2.5 sm:grid-cols-2">
          {visibleItems.map((item) => {
            const kind = item.kind ?? "approval"
            const decision = decisions[item.id]
            return (
              <div
                key={item.id}
                data-state={decision === undefined ? "pending" : decision ? "approved" : "rejected"}
                className="flex flex-col justify-between gap-3 rounded-xl bg-muted/35 p-3 shadow-[var(--shadow-surface)] transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)]"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <AgentMark name={item.agent ?? item.title} size="sm" active={decision === undefined} />
                      <span className="inline-flex min-w-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", KIND_DOT[kind])} />
                        <span className="truncate">{item.agent ?? KIND_LABEL[kind]}</span>
                      </span>
                    </div>
                    <span key={`${decision}-${kind}`} className="s02-pop-in motion-reduce:animate-none">
                      <AgentStatusPill
                        status={
                          decision !== undefined
                            ? decision
                              ? "done"
                              : "failed"
                            : kind === "error"
                              ? "failed"
                              : "waiting"
                        }
                        label={
                          decision !== undefined
                            ? decision
                              ? "Approved"
                              : "Rejected"
                            : KIND_LABEL[kind]
                        }
                      />
                    </span>
                  </div>
                  <p className="text-sm font-normal text-foreground">{item.title}</p>
                  {item.detail ? (
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  ) : null}
                </div>
                {decision !== undefined ? (
                  <Button size="xs" variant="ghost" onClick={() => undo(item.id)} className="w-fit active:bg-accent max-sm:min-h-11">
                    Undo
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button size="xs" variant="secondary" className="flex-1 active:bg-accent max-sm:min-h-11" onClick={() => decide(item.id, false)}>
                      {labels?.reject ?? "Reject"}
                    </Button>
                    <Button size="xs" className="flex-1 max-sm:min-h-11" onClick={() => decide(item.id, true)}>
                      {labels?.approve ?? "Approve"}
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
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
                  className="s02-pop-in flex items-center gap-2.5 rounded-lg bg-muted/35 px-3 py-2.5 motion-reduce:animate-none"
                >
                  {decision ? (
                    <CheckIcon className="size-4 shrink-0 text-rx-emerald" aria-hidden />
                  ) : (
                    <OctagonXIcon className="size-4 shrink-0 text-rx-rose" aria-hidden />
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
                    className="min-h-9 shrink-0 gap-1 text-muted-foreground hover:text-foreground active:bg-accent sm:min-h-7"
                  >
                    <ChevronLeftIcon className="size-3.5" />
                    {labels?.undo ?? "Undo"}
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
                  "relative overflow-hidden rounded-xl transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                  selected
                    ? "bg-muted/55 shadow-[var(--shadow-surface)]"
                    : "bg-muted/25 hover:bg-muted/40",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-2.5 bottom-2.5 left-0 w-[2px] rounded-full transition-opacity duration-200 ease-[var(--ease-snappy)]",
                    KIND_DOT[kind],
                    selected ? "opacity-100" : "opacity-0",
                  )}
                />
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-label={`${KIND_LABEL[kind]}: ${item.title}`}
                  onClick={() => setSelectedId(selected ? null : item.id)}
                  className="flex min-h-11 w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <AgentMark
                    name={item.agent ?? item.title}
                    size="sm"
                    active={!selected}
                    className="mt-0.5"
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
                  <span className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {item.time ?? KIND_LABEL[kind]}
                    </span>
                    {item.agent ? (
                      <span className="font-dotmatrix text-[0.6rem] tracking-wider text-muted-foreground/80 uppercase">
                        {item.agent}
                      </span>
                    ) : null}
                  </span>
                </button>

                <div
                  data-slot="agent-inbox-detail"
                  data-open={selected || undefined}
                  aria-hidden={!selected}
                  inert={!selected}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    selected ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-3 px-3 pb-3 pl-10">
                      {item.detail ? (
                        <p className="text-xs leading-relaxed font-normal text-muted-foreground">
                          {item.detail}
                        </p>
                      ) : null}
                      {item.steps?.length ? (
                        <ol className="s02-list-in grid gap-1 rounded-lg bg-card/80 p-2.5">
                          {item.steps.map((step, idx) => (
                            <li key={step} className="flex items-baseline gap-2 text-xs text-muted-foreground">
                              <span className="font-dotmatrix text-[0.6rem] text-foreground/65">
                                0{idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      ) : null}
                      {item.touches?.length ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.touches.map((file) => (
                            <span
                              key={file}
                              className="rounded bg-card px-2 py-0.5 font-dotmatrix text-[0.65rem] text-foreground"
                            >
                              {file}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="min-h-10 flex-1 active:bg-accent sm:min-h-8"
                          onClick={() => decide(item.id, false)}
                        >
                          {labels?.reject ?? "Reject"}
                        </Button>
                        <Button
                          size="sm"
                          className="min-h-10 flex-1 sm:min-h-8"
                          onClick={() => decide(item.id, true)}
                        >
                          <CheckIcon />
                          {labels?.approve ?? "Approve"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { AgentInbox }
export type {
  AgentInboxFilter,
  AgentInboxItem,
  AgentInboxKind,
  AgentInboxLabels,
  AgentInboxView,
}
