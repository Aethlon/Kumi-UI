import * as React from "react"
import { ArrowUpRight, Check } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { chipVariants } from "@/components/ui/chip"
import { SearchInput } from "@/components/ui/search-input"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface IntegrationPickerItem {
  id: string
  name: string
  category: string
  connected?: boolean
  icon?: React.ReactNode
  description?: string
  docsUrl?: string
}

function initialsFor(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("")
}

function LogoTile({
  item,
  size = "md",
}: {
  item: IntegrationPickerItem
  size?: "md" | "lg"
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-5",
        size === "lg" ? "size-11" : "size-9",
      )}
    >
      {item.icon ?? (
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {initialsFor(item.name)}
        </span>
      )}
    </span>
  )
}

function IntegrationPicker({
  title = "Integrations",
  integrations,
  selectedId,
  defaultSelectedId,
  onSelect,
  onConnect,
  onDisconnect,
  onToggleConnection,
  className,
}: {
  title?: string
  integrations: IntegrationPickerItem[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (integration: IntegrationPickerItem) => void
  /** Called with the next connected state (true = connect, false = disconnect). */
  onConnect?: (integration: IntegrationPickerItem, connected: boolean) => void
  onDisconnect?: (integration: IntegrationPickerItem) => void
  /** Alias invoked after connect/disconnect state flips. */
  onToggleConnection?: (integration: IntegrationPickerItem, connected: boolean) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string>("All")
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(
    defaultSelectedId,
  )
  // Optimistic connected flips, cleared when the prop value changes underneath.
  const [overrides, setOverrides] = React.useState<Record<string, boolean>>({})
  const prevConnectedRef = React.useRef<Record<string, boolean>>({})

  const categories = React.useMemo(() => {
    const seen: string[] = []
    for (const item of integrations) {
      if (!seen.includes(item.category)) seen.push(item.category)
    }
    return ["All", ...seen]
  }, [integrations])

  const filtered = integrations.filter((item) => {
    const matchesCategory = category === "All" || item.category === category
    const needle = query.trim().toLowerCase()
    const matchesQuery =
      needle.length === 0 ||
      item.name.toLowerCase().includes(needle) ||
      item.category.toLowerCase().includes(needle)
    return matchesCategory && matchesQuery
  })

  const isConnected = React.useCallback(
    (item: IntegrationPickerItem) => overrides[item.id] ?? item.connected ?? false,
    [overrides],
  )

  React.useEffect(() => {
    const prev = prevConnectedRef.current
    const changed: string[] = []
    for (const item of integrations) {
      const next = item.connected ?? false
      if (item.id in prev && prev[item.id] !== next) changed.push(item.id)
      prev[item.id] = next
    }
    if (changed.length > 0) {
      setOverrides((current) => {
        const next = { ...current }
        for (const id of changed) delete next[id]
        return next
      })
    }
  }, [integrations])

  const selected =
    integrations.find((item) => item.id === (selectedId ?? internalSelected)) ??
    filtered[0] ??
    integrations[0]

  function select(item: IntegrationPickerItem) {
    if (selectedId === undefined) setInternalSelected(item.id)
    onSelect?.(item)
  }

  function toggleConnection(item: IntegrationPickerItem) {
    const next = !isConnected(item)
    setOverrides((prev) => ({ ...prev, [item.id]: next }))
    if (next) {
      onConnect?.(item, next)
    } else if (onDisconnect) {
      onDisconnect(item)
    } else {
      onConnect?.(item, next)
    }
    onToggleConnection?.(item, next)
  }

  return (
    <section
      data-slot="integration-picker"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-normal tracking-tight text-foreground">
          {title}
        </h3>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {integrations.filter((item) => isConnected(item)).length}/
          {integrations.length} connected
        </span>
      </div>

      <SearchInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search integrations…"
        aria-label="Search integrations"
        className="max-w-none"
      />

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
        {categories.map((cat) => {
          const active = category === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={cn(
                chipVariants({ variant: active ? "default" : "muted" }),
                "cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              )}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {filtered.length > 0 ? (
        <ul className="flex flex-col">
          {filtered.map((item) => {
            const connected = isConnected(item)
            const isSelected = selected !== undefined && selected.id === item.id
            return (
              <li
                key={item.id}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-2 py-2 transition-colors duration-200 ease-[var(--ease-snappy)]",
                  isSelected ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => select(item)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <LogoTile item={item} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {item.name}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {item.category}
                    </span>
                  </span>
                </button>
                <Button
                  variant={connected ? "secondary" : "default"}
                  size="sm"
                  onClick={() => toggleConnection(item)}
                  className="shrink-0"
                >
                  {connected ? (
                    <Check size={14} weight="light" />
                  ) : null}
                  {connected ? "Connected" : "Connect"}
                </Button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="py-4 text-center text-sm font-normal text-muted-foreground">
          No integrations match your search.
        </p>
      )}

      {selected ? (
        <>
          <Separator />
          <div
            data-slot="integration-detail"
            className="flex items-start gap-3 rounded-xl bg-muted/40 p-3"
          >
            <LogoTile item={selected} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-normal text-foreground">
                {selected.name}
              </p>
              <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                {selected.category.toUpperCase()}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    isConnected(selected) ? "bg-brand" : "bg-muted-foreground/50",
                  )}
                />
                {isConnected(selected) ? "Connected" : "Not connected"}
              </p>
              {selected.description ? (
                <p className="mt-1 text-xs font-normal text-muted-foreground">
                  {selected.description}
                </p>
              ) : null}
            </div>
            <a
              href={selected.docsUrl ?? "#"}
              className="inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-3.5"
            >
              Docs
              <ArrowUpRight size={14} weight="light" />
            </a>
          </div>
        </>
      ) : null}
    </section>
  )
}

export { IntegrationPicker }
export type { IntegrationPickerItem }
