import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  PauseIcon as Pause,
  PencilSimpleIcon as PencilSimple,
  PlayIcon as Play,
  XIcon as X,
} from "@kumi/icons"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Switch } from "../switch/switch"
import { cn } from "@kumi/utils"

interface MemoryPanelItem {
  id: string
  text: string
  time?: string
}

interface MemoryPanelGroup {
  category: string
  items: MemoryPanelItem[]
}

interface RemovedMemory {
  category: string
  item: MemoryPanelItem
  index: number
}

const ALL = "All"

/*
 * MemoryPanel — what the assistant remembers. A master switch pauses
 * saving, category chips filter the groups, and each row can be edited
 * inline, paused (muted), or forgotten. Forgotten items land in an undo
 * tray at the bottom until restored.
 */
function MemoryPanel({
  groups: initialGroups,
  title = "What the assistant remembers",
  remembered,
  defaultRemembered = true,
  onRememberedChange,
  onForget,
  onUndo,
  onEdit,
  className,
}: {
  groups: MemoryPanelGroup[]
  title?: string
  remembered?: boolean
  defaultRemembered?: boolean
  onRememberedChange?: (remembered: boolean) => void
  onForget?: (item: MemoryPanelItem, category: string) => void
  onUndo?: (item: MemoryPanelItem, category: string) => void
  onEdit?: (item: MemoryPanelItem, category: string) => void
  className?: string
}) {
  const [panelGroups, setPanelGroups] = React.useState<MemoryPanelGroup[]>(
    () =>
      initialGroups.map((group) => ({
        category: group.category,
        items: group.items.map((item) => ({ ...item })),
      })),
  )
  const [internalRemembered, setInternalRemembered] =
    React.useState(defaultRemembered)
  const [activeCategory, setActiveCategory] = React.useState(ALL)
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const [pausedIds, setPausedIds] = React.useState<string[]>([])
  const [removed, setRemoved] = React.useState<RemovedMemory[]>([])

  const isRemembered = remembered ?? internalRemembered

  const categories = panelGroups.map((group) => group.category)
  const totalCount = panelGroups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  )
  const visibleGroups =
    activeCategory === ALL
      ? panelGroups
      : panelGroups.filter((group) => group.category === activeCategory)
  const visibleCount = visibleGroups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  )

  function setRemembered(next: boolean) {
    if (remembered === undefined) setInternalRemembered(next)
    onRememberedChange?.(next)
  }

  function togglePaused(id: string) {
    setPausedIds((current) =>
      current.includes(id)
        ? current.filter((pausedId) => pausedId !== id)
        : [...current, id],
    )
  }

  function forget(category: string, item: MemoryPanelItem) {
    const group = panelGroups.find((entry) => entry.category === category)
    if (!group) return
    const index = group.items.findIndex((entry) => entry.id === item.id)
    if (index < 0) return
    setPanelGroups((current) =>
      current.map((entry) =>
        entry.category === category
          ? {
              ...entry,
              items: entry.items.filter((entryItem) => entryItem.id !== item.id),
            }
          : entry,
      ),
    )
    setRemoved((tray) => [...tray, { category, item, index }])
    if (editingId === item.id) setEditingId(null)
    onForget?.(item, category)
  }

  function undo(entry: RemovedMemory) {
    setPanelGroups((current) =>
      current.map((group) => {
        if (group.category !== entry.category) return group
        const items = [...group.items]
        items.splice(Math.min(entry.index, items.length), 0, entry.item)
        return { ...group, items }
      }),
    )
    setRemoved((tray) => tray.filter((candidate) => candidate !== entry))
    onUndo?.(entry.item, entry.category)
  }

  function startEdit(item: MemoryPanelItem) {
    setEditingId(item.id)
    setDraft(item.text)
  }

  function saveEdit(category: string, item: MemoryPanelItem) {
    const text = draft.trim() || item.text
    const updated = { ...item, text }
    setPanelGroups((current) =>
      current.map((group) =>
        group.category === category
          ? {
              ...group,
              items: group.items.map((entryItem) =>
                entryItem.id === item.id ? updated : entryItem,
              ),
            }
          : group,
      ),
    )
    setEditingId(null)
    onEdit?.(updated, category)
  }

  return (
    <div
      data-slot="memory-panel"
      data-remembered={isRemembered}
      data-category={activeCategory}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">
            {title}
          </p>
          <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
            {totalCount} MEMORIES
          </p>
        </div>
        <Switch
          checked={isRemembered}
          onCheckedChange={(checked) => setRemembered(checked === true)}
          aria-label="Remembering"
        />
      </div>

      <p
        aria-live="polite"
        className={cn(
          "font-dotmatrix text-[0.65rem] tracking-widest uppercase",
          isRemembered ? "text-muted-foreground" : "text-rx-amber",
        )}
      >
        {isRemembered ? "Saving new memories" : "Paused — not saving"}
      </p>

      <div className="flex flex-wrap gap-1.5" aria-label="Category filter">
        {[ALL, ...categories].map((category) => {
          const active = activeCategory === category
          const count =
            category === ALL
              ? totalCount
              : (panelGroups.find((group) => group.category === category)
                  ?.items.length ?? 0)
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-normal transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {category}
              <span className="font-dotmatrix text-[0.65rem] tabular-nums">
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div
        className={cn(
          "grid max-h-96 gap-4 overflow-y-auto overscroll-contain pr-0.5 transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          !isRemembered && "pointer-events-none opacity-45",
        )}
      >
        {visibleGroups.length === 0 || visibleCount === 0 ? (
          <p className="py-2 text-sm font-normal text-muted-foreground">
            Nothing remembered here yet.
          </p>
        ) : (
          visibleGroups.map((group) => (
            <section key={group.category} className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-micro">{group.category}</h3>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {group.items.length}
                </span>
              </div>
              <ul className="grid gap-0.5">
                {group.items.map((item) => {
                  const paused = pausedIds.includes(item.id)
                  const editing = editingId === item.id
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-1.5 rounded-lg px-1.5 py-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted/60"
                    >
                      {editing ? (
                        <>
                          <Input
                            autoFocus
                            value={draft}
                            aria-label="Edit memory"
                            className="h-11 flex-1"
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") {
                                event.preventDefault()
                                saveEdit(group.category, item)
                              }
                              if (event.key === "Escape") {
                                event.preventDefault()
                                setEditingId(null)
                              }
                            }}
                          />
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="min-h-11 min-w-11 touch-manipulation"
                            aria-label="Save memory"
                            onClick={() => saveEdit(group.category, item)}
                          >
                            <Check size={14} weight="light" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="min-h-11 min-w-11 touch-manipulation"
                            aria-label="Cancel editing"
                            onClick={() => setEditingId(null)}
                          >
                            <X size={14} weight="light" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <span className="min-w-0 flex-1">
                            <span
                              className={cn(
                                "block truncate text-sm font-normal",
                                paused
                                  ? "text-muted-foreground"
                                  : "text-foreground",
                              )}
                            >
                              {item.text}
                            </span>
                            {paused ? (
                              <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                                Paused
                              </span>
                            ) : null}
                          </span>
                          {item.time ? (
                            <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                              {item.time}
                            </span>
                          ) : null}
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="min-h-11 min-w-11 touch-manipulation"
                            aria-label={`Edit memory: ${item.text}`}
                            disabled={!isRemembered}
                            onClick={() => startEdit(item)}
                          >
                            <PencilSimple size={14} weight="light" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="min-h-11 min-w-11 touch-manipulation"
                            aria-pressed={paused}
                            aria-label={`${paused ? "Resume" : "Pause"} memory: ${item.text}`}
                            disabled={!isRemembered}
                            onClick={() => togglePaused(item.id)}
                          >
                            {paused ? (
                              <Play size={14} weight="light" />
                            ) : (
                              <Pause size={14} weight="light" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="min-h-11 min-w-11 touch-manipulation"
                            aria-label={`Forget memory: ${item.text}`}
                            disabled={!isRemembered}
                            onClick={() => forget(group.category, item)}
                          >
                            <X size={14} weight="light" />
                          </Button>
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))
        )}
      </div>

      {removed.length > 0 ? (
        <div className="grid gap-1.5 rounded-lg bg-muted/70 p-2.5 motion-safe:s02-dialog-in">
          <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Removed · {removed.length}
          </p>
          <ul className="grid gap-1">
            {removed.map((entry) => (
              <li
                key={entry.item.id}
                className="flex items-center gap-2"
              >
                <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
                  {entry.item.text}
                </span>
                <button
                  type="button"
                  aria-label={`Undo forgetting: ${entry.item.text}`}
                  onClick={() => undo(entry)}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                >
                  <ArrowCounterClockwise size={12} weight="light" aria-hidden />
                  Undo
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export { MemoryPanel }
export type { MemoryPanelGroup, MemoryPanelItem }
