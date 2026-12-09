import * as React from "react"
import { ArrowsDownUp, Check, Copy, Globe } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface NetworkCallEntry {
  id: string
  name: string
  kind: "llm" | "tool"
  startMs: number
  durationMs: number
  status: string
  tokens?: number
  request: string
  response: string
  retries?: number
}

function ToolCallsNetwork({
  calls,
  title = "Calls waterfall",
  subtitle,
  className,
}: {
  calls: NetworkCallEntry[]
  title?: string
  subtitle?: string
  className?: string
}) {
  const [filter, setFilter] = React.useState<"all" | "llm" | "tool" | "error">("all")
  const [sortBy, setSortBy] = React.useState<"start" | "duration">("start")
  const [selectedId, setSelectedId] = React.useState(calls[0]?.id ?? "")
  const [tab, setTab] = React.useState<"request" | "response" | "retries">("request")
  const [copied, setCopied] = React.useState(false)

  const isFailed = (c: NetworkCallEntry) =>
    c.status !== "200" && c.status !== "ok"

  const errorCount = calls.filter(isFailed).length
  const totalTokens = calls.reduce((s, c) => s + (c.tokens ?? 0), 0)
  const totalEnd = Math.max(1, ...calls.map((c) => c.startMs + c.durationMs))

  const filtered = React.useMemo(() => {
    const base =
      filter === "all"
        ? calls
        : filter === "error"
          ? calls.filter(isFailed)
          : calls.filter((c) => c.kind === filter)
    return [...base].sort((a, b) =>
      sortBy === "duration" ? b.durationMs - a.durationMs : a.startMs - b.startMs,
    )
  }, [calls, filter, sortBy])

  const selected = filtered.find((c) => c.id === selectedId) ?? filtered[0]
  const payloadText = selected
    ? tab === "request"
      ? selected.request
      : tab === "response"
        ? selected.response
        : `Retries attempted: ${selected.retries ?? 0}`
    : ""

  return (
    <AgentSurface
      data-slot="tool-calls-network"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Globe size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={errorCount > 0 ? "failed" : "done"}
            label={errorCount > 0 ? `${errorCount} failed` : `${calls.length} ok`}
          />
        }
      />

      {/* Mini overview scrubber bar */}
      <div className="relative h-6 rounded-lg bg-muted/35 px-1.5" aria-hidden>
        {calls.map((c) => {
          const left = (c.startMs / totalEnd) * 100
          const width = Math.max(2, (c.durationMs / totalEnd) * 100)
          return (
            <span
              key={c.id}
              className={cn(
                "absolute top-1.5 bottom-1.5 rounded-[2px]",
                isFailed(c) ? "bg-foreground" : "bg-foreground/40",
              )}
              style={{ left: `${left}%`, width: `${width}%` }}
            />
          )
        })}
      </div>

      {/* Filter & sort bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Call kind filter"
          className="inline-flex flex-wrap rounded-lg bg-muted/45 p-0.5"
        >
          {(
            [
              { id: "all", label: `All ${calls.length}` },
              { id: "llm", label: "LLM" },
              { id: "tool", label: "Tool" },
              { id: "error", label: `Errors ${errorCount}` },
            ] as const
          ).map((k) => (
            <button
              key={k.id}
              type="button"
              role="tab"
              aria-selected={filter === k.id}
              onClick={() => setFilter(k.id)}
              className={cn(
                "min-h-8 rounded-md px-2.5 font-dotmatrix text-[0.65rem] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7",
                filter === k.id
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {k.label}
            </button>
          ))}
        </div>

        <Button
          size="xs"
          variant="ghost"
          onClick={() => setSortBy((s) => (s === "start" ? "duration" : "start"))}
          className="gap-1 font-dotmatrix text-[0.65rem]"
        >
          <ArrowsDownUp size={12} weight="light" aria-hidden />
          {sortBy === "start" ? "Order: time" : "Order: slowest"}
        </Button>
      </div>

      {/* Waterfall rows */}
      <div className="overflow-x-auto">
        <div className="min-w-[440px] grid gap-1">
          <div className="grid grid-cols-[minmax(0,11rem)_3.5rem_minmax(0,1fr)_4.5rem] items-center gap-2 px-2.5 pb-1 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
            <span>Call</span>
            <span>Status</span>
            <span>Waterfall</span>
            <span className="text-right">Duration</span>
          </div>
          {filtered.map((call) => {
            const isSelected = call.id === selected?.id
            const failed = isFailed(call)
            const left = (call.startMs / totalEnd) * 100
            const width = Math.max(4, (call.durationMs / totalEnd) * 100)
            return (
              <button
                key={call.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(call.id)}
                className={cn(
                  "grid grid-cols-[minmax(0,11rem)_3.5rem_minmax(0,1fr)_4.5rem] items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "bg-muted/25 hover:bg-muted/45",
                )}
              >
                <span className="truncate font-dotmatrix text-xs text-foreground">
                  {call.name}
                </span>
                <span
                  className={cn(
                    "w-fit rounded px-1.5 py-0.5 font-dotmatrix text-[0.6rem] uppercase",
                    failed
                      ? "bg-foreground text-background"
                      : "bg-card text-muted-foreground",
                  )}
                >
                  {call.status}
                </span>
                <span className="relative h-2 rounded-full bg-muted/60">
                  <span
                    className={cn(
                      "absolute top-0 bottom-0 rounded-full",
                      call.kind === "llm" || failed ? "bg-foreground" : "bg-foreground/50",
                    )}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
                <span className="text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {call.durationMs}ms
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {selected ? (
        <div className="s02-pop-in rounded-xl bg-muted/40 p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div role="tablist" aria-label="Payload inspector" className="inline-flex rounded-md bg-background/50 p-0.5">
              {(["request", "response", "retries"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "rounded px-2 py-1 font-dotmatrix text-[0.65rem] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    tab === t ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                navigator.clipboard?.writeText(payloadText).catch(() => {})
                setCopied(true)
                window.setTimeout(() => setCopied(false), 1200)
              }}
              className="h-6 gap-1 px-2 font-dotmatrix text-[0.6rem]"
            >
              {copied ? <Check size={11} weight="light" /> : <Copy size={11} weight="light" />}
              {copied ? "Copied" : "Copy JSON"}
            </Button>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-card p-2.5 font-dotmatrix text-xs text-foreground">
            {payloadText}
          </pre>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/25 pt-2.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        <span>
          {filtered.length}/{calls.length} CALLS · {errorCount} FAILED
        </span>
        <span>
          {totalTokens.toLocaleString()} TOKENS · {(totalEnd / 1000).toFixed(2)}S TOTAL
        </span>
      </div>
    </AgentSurface>
  )
}

export { ToolCallsNetwork }
export type { NetworkCallEntry }
