import * as React from "react"
import { cn } from "@kumi/utils"

interface NetworkCallEntry {
  id: string
  name: string
  kind: "llm" | "tool"
  startMs: number
  durationMs: number
  status: "200" | "retry" | "error"
  request: string
  response: string
  retries?: number
}

function ToolCallsNetwork({
  calls,
  title = "Calls waterfall",
  className,
}: {
  calls: NetworkCallEntry[]
  title?: string
  className?: string
}) {
  const [filter, setFilter] = React.useState<"all" | "llm" | "tool">("all")
  const [selectedId, setSelectedId] = React.useState(calls[0]?.id ?? "")
  const [tab, setTab] = React.useState<"request" | "response" | "retries">("request")

  const filtered = React.useMemo(
    () => (filter === "all" ? calls : calls.filter((c) => c.kind === filter)),
    [calls, filter],
  )
  const totalEnd = Math.max(
    1,
    ...calls.map((c) => c.startMs + c.durationMs),
  )
  const selected = filtered.find((c) => c.id === selectedId) ?? filtered[0]

  return (
    <section
      data-slot="tool-calls-network"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div role="tablist" aria-label="Call kind filter" className="inline-flex rounded-lg bg-muted/45 p-0.5">
          {(["all", "llm", "tool"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={filter === k}
              onClick={() => setFilter(k)}
              className={cn(
                "min-h-8 rounded-md px-2.5 font-dotmatrix text-[0.65rem] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7",
                filter === k ? "bg-card text-foreground shadow-[var(--shadow-surface)]" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-1">
        {filtered.map((call) => {
          const isSelected = call.id === selected?.id
          const left = (call.startMs / totalEnd) * 100
          const width = Math.max(4, (call.durationMs / totalEnd) * 100)
          return (
            <button
              key={call.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(call.id)}
              className={cn(
                "grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)_4rem] items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "bg-muted/25 hover:bg-muted/45",
              )}
            >
              <span className="truncate font-dotmatrix text-xs text-foreground">
                {call.name}
              </span>
              <span className="relative h-2 rounded-full bg-muted/60">
                <span
                  className={cn(
                    "absolute top-0 bottom-0 rounded-full",
                    call.kind === "llm" ? "bg-foreground" : "bg-foreground/55",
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

      {selected ? (
        <div className="rounded-xl bg-muted/40 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-md bg-background/50 p-0.5">
              {(["request", "response", "retries"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    "rounded px-2 py-1 font-dotmatrix text-[0.65rem] uppercase transition-colors",
                    tab === t ? "bg-card text-foreground" : "text-muted-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
              STATUS {selected.status}
            </span>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-card p-2.5 font-dotmatrix text-xs text-foreground">
            {tab === "request"
              ? selected.request
              : tab === "response"
                ? selected.response
                : `Retries attempted: ${selected.retries ?? 0}`}
          </pre>
        </div>
      ) : null}
    </section>
  )
}

export { ToolCallsNetwork }
export type { NetworkCallEntry }
