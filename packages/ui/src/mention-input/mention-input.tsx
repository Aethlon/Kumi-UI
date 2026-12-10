import * as React from "react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

interface Mention {
  id: string
  label: string
  detail?: string
}

/*
 * MentionInput — a single-line field where typing `@` opens an anchored
 * listbox of mentions. Arrow keys move the active option (aria-activedescendant),
 * Enter picks it, Escape dismisses until the text changes again.
 */
function MentionInput({
  mentions,
  value,
  defaultValue = "",
  onValueChange,
  onMentionSelect,
  placeholder = "Reference with @…",
  className,
}: {
  mentions: Mention[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onMentionSelect?: (mention: Mention) => void
  placeholder?: string
  className?: string
}) {
  const generatedId = React.useId().replace(/:/g, "")
  const listId = `mention-input-${generatedId}-list`
  const [internal, setInternal] = React.useState(defaultValue)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const current = value ?? internal

  const atIndex = current.lastIndexOf("@")
  const afterAt = atIndex >= 0 ? current.slice(atIndex + 1) : null
  const query = afterAt !== null && !/\s/.test(afterAt) ? afterAt : null
  const open = query !== null && !dismissed
  const term = query?.toLowerCase() ?? ""
  const visible =
    query === null ? [] : mentions.filter((mention) => mention.label.toLowerCase().includes(term))
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(mention: Mention) {
    set(`${current.slice(0, atIndex)}@${mention.label} `)
    setDismissed(false)
    setActiveIndex(0)
    onMentionSelect?.(mention)
  }

  return (
    <div data-slot="mention-input" className={cn("relative w-full max-w-sm", className)}>
      <Input
        value={current}
        onChange={(event) => {
          setDismissed(false)
          setActiveIndex(0)
          set(event.target.value)
        }}
        onKeyDown={(event) => {
          if (!open) return
          if (event.key === "ArrowDown") {
            event.preventDefault()
            setActiveIndex((index) => (visible.length === 0 ? 0 : (index + 1) % visible.length))
          } else if (event.key === "ArrowUp") {
            event.preventDefault()
            setActiveIndex((index) =>
              visible.length === 0 ? 0 : (index - 1 + visible.length) % visible.length,
            )
          } else if (event.key === "Enter" && visible[clampedIndex]) {
            event.preventDefault()
            pick(visible[clampedIndex])
          } else if (event.key === "Escape") {
            event.preventDefault()
            setDismissed(true)
          } else if (event.key === "Tab") {
            setDismissed(true)
          }
        }}
        placeholder={placeholder}
        aria-label="Message with mentions"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined
        }
        className="max-sm:min-h-11"
      />

      <div
        data-slot="mention-input-panel"
        data-state={open ? "open" : "closed"}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full z-50 mt-1.5 origin-top motion-reduce:animate-none",
          open ? "s02-menu-in" : "s02-menu-out pointer-events-none",
        )}
      >
        {query !== null ? (
          <ul
            id={listId}
            role="listbox"
            aria-label="Mentions"
            className="s02-list-in max-h-48 overflow-y-auto overscroll-contain rounded-lg bg-popover p-1 shadow-[var(--shadow-surface)]"
          >
            {visible.length === 0 ? (
              <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">
                No matches for @{query}
              </li>
            ) : (
              visible.map((mention, index) => (
                <li key={mention.id}>
                  <button
                    type="button"
                    id={`${listId}-opt-${mention.id}`}
                    role="option"
                    aria-selected={index === clampedIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => pick(mention)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11",
                      index === clampedIndex
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <span className="font-dotmatrix text-brand">@{mention.label}</span>
                    {mention.detail ? <span className="truncate text-xs">{mention.detail}</span> : null}
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>
    </div>
  )
}

export { MentionInput }
export type { Mention }
