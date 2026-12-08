import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AgentLedgerEntry {
  id: string
  action: string
  target: string
  time: string
  undone?: boolean
}

function AgentLedger({
  entries,
  title = "Changes",
  onUndo,
  className,
}: {
  entries: AgentLedgerEntry[]
  title?: string
  onUndo?: (id: string) => void
  className?: string
}) {
  const [undoneIds, setUndoneIds] = React.useState<ReadonlySet<string>>(() =>
    new Set(entries.filter((entry) => entry.undone).map((entry) => entry.id)),
  )

  React.useEffect(() => {
    setUndoneIds(new Set(entries.filter((entry) => entry.undone).map((entry) => entry.id)))
  }, [entries])

  function undo(id: string) {
    if (undoneIds.has(id)) return
    setUndoneIds((prev) => new Set(prev).add(id))
    onUndo?.(id)
  }

  const undoneCount = entries.filter(
    (entry) => entry.undone || undoneIds.has(entry.id),
  ).length

  return (
    <div
      data-slot="agent-ledger"
      className={cn(
        "flex w-full flex-col rounded-2xl bg-card p-3 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3 px-2 pt-1 pb-2">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {entries.length} ENTRIES
        </p>
      </div>

      {entries.length ? (
        <ul className="flex flex-col">
          {entries.map((entry) => {
            const undone = Boolean(entry.undone || undoneIds.has(entry.id))
            return (
              <li
                key={entry.id}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2 py-2 transition-[opacity,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/40",
                  undone && "opacity-50",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                    undone ? "bg-muted-foreground/40" : "bg-brand",
                  )}
                />
                <span
                  className={cn(
                    "shrink-0 text-sm font-normal text-foreground",
                    undone && "text-muted-foreground line-through decoration-muted-foreground/60",
                  )}
                >
                  {entry.action}
                </span>
                <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground">
                  {entry.target}
                </span>
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                  {entry.time}
                </span>
                {undone ? (
                  <Badge variant="outline" className="shrink-0 font-normal">
                    Undone
                  </Badge>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  disabled={undone}
                  aria-label={`Undo ${entry.action} ${entry.target}`}
                  onClick={() => undo(entry.id)}
                  className="shrink-0"
                >
                  Undo
                </Button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="px-2 py-4 text-sm font-normal text-muted-foreground">
          No changes yet
        </p>
      )}

      <div className="mt-1 border-t border-border/30 px-2 pt-3 pb-1">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {entries.length} changes · {undoneCount} undone
        </p>
      </div>
    </div>
  )
}

export { AgentLedger }
export type { AgentLedgerEntry }
