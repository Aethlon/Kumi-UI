import * as React from "react"
import { SearchIcon } from "@kumi/icons"

import { Input } from "../input/input"
import { Kbd } from "../kbd/kbd"
import { cn } from "@kumi/utils"

interface CommandMenuAction {
  id: string
  label: string
  group: "Tools" | "Commands"
  shortcut?: string
}

function CommandMenu({
  actions,
  onSelect,
  className,
}: {
  actions: CommandMenuAction[]
  onSelect?: (id: string) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [selectedId, setSelectedId] = React.useState<string | null>(actions[0]?.id ?? null)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  const groups = (["Tools", "Commands"] as const)
    .map((group) => ({ group, items: filtered.filter((a) => a.group === group) }))
    .filter((g) => g.items.length > 0)

  return (
    <section
      data-slot="command-menu"
      aria-label="Command menu"
      className={cn(
        "flex w-full max-w-md flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-modal)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border/30 px-3 py-2">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands or tool actions…"
          aria-label="Search commands"
          className="min-h-8 border-0 bg-transparent px-0 shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
        />
      </div>

      <div className="grid max-h-72 gap-2 overflow-y-auto p-2">
        {groups.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            No matching commands
          </p>
        ) : (
          groups.map((section) => (
            <div key={section.group}>
              <p className="text-micro px-2 py-1">{section.group}</p>
              <ul className="grid gap-0.5">
                {section.items.map((item) => {
                  const active = item.id === selectedId
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-selected={active}
                        onMouseEnter={() => setSelectedId(item.id)}
                        onClick={() => {
                          setSelectedId(item.id)
                          onSelect?.(item.id)
                        }}
                        className={cn(
                          "flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                          active
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                        )}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.shortcut ? (
                          <Kbd className="shrink-0 font-dotmatrix text-[0.65rem]">
                            {item.shortcut}
                          </Kbd>
                        ) : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export { CommandMenu }
export type { CommandMenuAction }
