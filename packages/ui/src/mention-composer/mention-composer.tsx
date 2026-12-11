import * as React from "react"
import { AtIcon as At } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { mentionComposerVariants, type MentionComposerVariantProps } from "./mention-composer.variants"
import type { MentionComposerPerson, MentionComposerProps } from "./mention-composer.types"

const DEFAULT_PEOPLE: MentionComposerPerson[] = [
  { id: "ada", label: "Ada Lovelace", detail: "Engineering" },
  { id: "ben", label: "Ben Hart", detail: "Design" },
  { id: "cy", label: "Cy Park", detail: "Product" },
  { id: "dee", label: "Dee Rao", detail: "Support" },
  { id: "eli", label: "Eli Moss", detail: "Engineering" },
]

/*
 * MentionComposer — type `@` in the draft to filter people in an inline
 * panel below the field. Arrows move, Enter picks, Escape dismisses.
 */
function MentionComposer({
  label = "Message",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Write, then type @ to mention someone…",
  people = DEFAULT_PEOPLE,
  onMentionSelect,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: MentionComposerProps & MentionComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `mention-composer-${generatedId}`
  const listId = `${fieldId}-list`
  const [internal, setInternal] = React.useState(defaultValue)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const current = value ?? internal

  const atIndex = current.lastIndexOf("@")
  const afterAt = atIndex >= 0 ? current.slice(atIndex + 1) : null
  const query = afterAt !== null && !/\s/.test(afterAt) ? afterAt : null
  const open = query !== null && !dismissed && !disabled
  const term = query?.toLowerCase() ?? ""
  const visible =
    query === null ? [] : people.filter((person) => person.label.toLowerCase().includes(term))
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(person: MentionComposerPerson) {
    set(`${current.slice(0, atIndex)}@${person.label} `)
    setActiveIndex(0)
    onMentionSelect?.(person)
    textareaRef.current?.focus()
  }

  function startMention() {
    set(`${current}@`)
    setDismissed(false)
    setActiveIndex(0)
    textareaRef.current?.focus()
  }

  return (
    <div data-slot="mention-composer" className={cn(mentionComposerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={fieldId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Type @ to mention; arrows move, Enter picks.</p>
        </div>
        <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={startMention} className="max-sm:min-h-11">
          <At weight="light" data-icon="inline-start" />
          Mention
        </Button>
      </div>

      <Textarea
        ref={textareaRef}
        id={fieldId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        role="combobox"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined}
        onChange={(event) => {
          setDismissed(false)
          setActiveIndex(0)
          set(event.target.value)
        }}
        onKeyDown={(event) => {
          if (!open) return
          if (event.key === "ArrowDown") {
            event.preventDefault()
            setActiveIndex((i) => (visible.length === 0 ? 0 : (i + 1) % visible.length))
          } else if (event.key === "ArrowUp") {
            event.preventDefault()
            setActiveIndex((i) => (visible.length === 0 ? 0 : (i - 1 + visible.length) % visible.length))
          } else if (event.key === "Enter" && visible[clampedIndex]) {
            event.preventDefault()
            pick(visible[clampedIndex])
          } else if (event.key === "Escape") {
            setDismissed(true)
          }
        }}
      />

      <div
        data-slot="mention-composer-panel"
        data-state={open ? "open" : "closed"}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          open ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {query !== null ? (
            <ul
              key={open ? "open" : "closed"}
              id={listId}
              role="listbox"
              aria-label="People"
              className="s02-list-in max-h-48 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1"
            >
              {visible.length === 0 ? (
                <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">No matches for @{query}</li>
              ) : (
                visible.map((person, index) => (
                  <li key={person.id}>
                    <button
                      type="button"
                      id={`${listId}-opt-${person.id}`}
                      role="option"
                      aria-selected={index === clampedIndex}
                      onClick={() => pick(person)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11",
                        index === clampedIndex ? "bg-accent text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <span className="font-dotmatrix text-brand">@{person.label}</span>
                      {person.detail ? <span className="truncate text-xs">{person.detail}</span> : null}
                    </button>
                  </li>
                ))
              )}
            </ul>
          ) : null}
        </div>
      </div>

      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite" data-count={current.length}>
        {current.length} chars
      </p>
    </div>
  )
}

export { MentionComposer }
