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
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelectedChange,
  className,
}: {
  actions: CommandMenuAction[]
  onSelect?: (id: string) => void
  /** Controlled highlighted action id. */
  selectedId?: string | null
  /** Uncontrolled initial highlighted action id. Defaults to the first action. */
  defaultSelectedId?: string | null
  /** Fired whenever the highlighted action changes (hover, focus, arrows, click). */
  onSelectedChange?: (id: string | null) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    defaultSelectedId ?? actions[0]?.id ?? null,
  )
  const selectedId = selectedIdProp ?? internalSelectedId

  const setSelected = React.useCallback(
    (id: string | null) => {
      if (selectedIdProp === undefined) setInternalSelectedId(id)
      onSelectedChange?.(id)
    },
    [selectedIdProp, onSelectedChange],
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  /* Keep the highlight inside the filtered list as the query changes. */
  React.useEffect(() => {
    if (filtered.length === 0) return
    if (!filtered.some((a) => a.id === selectedId)) setSelected(filtered[0]!.id)
  }, [filtered, selectedId, setSelected])

  const groups = (["Tools", "Commands"] as const)
    .map((group) => ({ group, items: filtered.filter((a) => a.group === group) }))
    .filter((g) => g.items.length > 0)

  function handleListKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    if (filtered.length === 0) return
    event.preventDefault()
    const index = filtered.findIndex((a) => a.id === selectedId)
    const delta = event.key === "ArrowDown" ? 1 : -1
    const next =
      filtered[(index + delta + filtered.length) % filtered.length] ?? filtered[0]!
    setSelected(next.id)
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-action-id="${next.id}"]`)
      ?.focus()
  }

  return (
    <section
      data-slot="command-menu"
      aria-label="Command menu"
      className={cn(
        "flex w-full max-w-md flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-modal)]",
        className,
      )}
    >
      <div className="flex min-h-11 items-center gap-2 border-b border-border/30 px-3 py-2">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands or tool actions…"
          aria-label="Search commands"
          className="min-h-8 border-0 bg-transparent px-0 shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
        />
      </div>

      <div
        className="grid max-h-72 gap-2 overflow-y-auto overscroll-contain p-2"
        onKeyDown={handleListKeyDown}
      >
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
                        data-action-id={item.id}
                        aria-selected={active}
                        onMouseEnter={() => setSelected(item.id)}
                        onFocus={() => setSelected(item.id)}
                        onClick={() => {
                          setSelected(item.id)
                          onSelect?.(item.id)
                        }}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted/50 hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                          active && "bg-muted text-foreground",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                            active ? "bg-brand" : "bg-transparent",
                          )}
                        />
                        <span className="min-w-0 flex-1 truncate">{item.label}</span>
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
