import * as React from "react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import { mentionPickerVariants, type MentionPickerVariantProps } from "./mention-picker.variants"
import type { MentionOption, MentionPickerProps } from "./mention-picker.types"

/*
 * MentionPicker — type `@` to filter options; Arrow keys move the active
 * row, Enter picks it, Escape dismisses until the text changes again.
 */
function MentionPicker({
  label = "Message",
  options,
  value,
  defaultValue = "",
  onValueChange,
  onMentionSelect,
  placeholder = "Write @ to mention…",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: MentionPickerProps & MentionPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `mention-${generatedId}`
  const listId = `${fieldId}-list`
  const [internal, setInternal] = React.useState(defaultValue)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const current = value ?? internal

  const atIndex = current.lastIndexOf("@")
  const afterAt = atIndex >= 0 ? current.slice(atIndex + 1) : null
  const query = afterAt !== null && !/\s/.test(afterAt) ? afterAt : null
  const open = query !== null && !dismissed && !disabled
  const visible = open
    ? options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
    : []
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(mention: MentionOption) {
    set(`${current.slice(0, atIndex)}@${mention.label} `)
    setActiveIndex(0)
    onMentionSelect?.(mention)
    inputRef.current?.focus()
  }

  return (
    <div data-slot="mention-picker" className={cn(mentionPickerVariants({ variant, size }), className)} {...props}>
      <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
        {label}
      </label>
      <div className="relative">
        <Input
          ref={inputRef}
          id={fieldId}
          value={current}
          disabled={disabled}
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
          placeholder={placeholder}
          role="combobox"
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined}
        />
        {open ? (
          <ul
            id={listId}
            role="listbox"
            aria-label="Mentions"
            className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-48 overflow-y-auto rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)]"
          >
            {visible.length === 0 ? (
              <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">No matches</li>
            ) : (
              visible.map((mention, index) => (
                <li key={mention.id}>
                  <button
                    type="button"
                    id={`${listId}-opt-${mention.id}`}
                    role="option"
                    aria-selected={index === clampedIndex}
                    onMouseDown={(event) => {
                      event.preventDefault()
                      pick(mention)
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                      index === clampedIndex ? "bg-accent text-foreground" : "text-muted-foreground",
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

export { MentionPicker }
