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
  const visible = React.useMemo(
    () =>
      open
        ? options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
        : [],
    [open, options, query],
  )
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  // Floating-surface presence: keep the list mounted briefly on close so the
  // s02-menu-out exit can play on data-closed before unmount (140ms).
  const [closing, setClosing] = React.useState(false)
  const lastVisibleRef = React.useRef<MentionOption[]>([])
  React.useEffect(() => {
    if (open) {
      lastVisibleRef.current = visible
      setClosing(false)
      return
    }
    if (lastVisibleRef.current.length === 0) return
    setClosing(true)
    const timer = window.setTimeout(() => {
      setClosing(false)
      lastVisibleRef.current = []
    }, 140)
    return () => window.clearTimeout(timer)
  }, [open, visible])
  const shownOptions = open ? visible : lastVisibleRef.current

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
          className="pointer-coarse:min-h-11 transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          role="combobox"
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined}
        />
        {open || closing ? (
          <ul
            id={listId}
            role="listbox"
            aria-label="Mentions"
            data-open={open || undefined}
            data-closed={!open || undefined}
            data-slot="mention-picker-listbox"
            aria-hidden={!open || undefined}
            inert={!open || undefined}
            className={cn(
              "absolute inset-x-0 top-full z-50 mt-1.5 max-h-48 overscroll-contain overflow-y-auto rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)] motion-reduce:animate-none",
              open ? "s02-menu-in" : "s02-menu-out",
            )}
          >
            {shownOptions.length === 0 ? (
              <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">No matches</li>
            ) : (
              shownOptions.map((mention, index) => (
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
                      "flex min-h-11 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-9",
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
