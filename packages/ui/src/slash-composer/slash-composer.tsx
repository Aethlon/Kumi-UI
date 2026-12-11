import * as React from "react"
import { TerminalIcon as Terminal } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { slashComposerVariants, type SlashComposerVariantProps } from "./slash-composer.variants"
import type { SlashComposerCommand, SlashComposerProps } from "./slash-composer.types"

const DEFAULT_COMMANDS: SlashComposerCommand[] = [
  { id: "heading", label: "heading", description: "Section heading", insert: "## Heading\n" },
  { id: "bullet", label: "bullet", description: "Bullet point", insert: "- " },
  { id: "todo", label: "todo", description: "Checkbox item", insert: "- [ ] " },
  { id: "quote", label: "quote", description: "Block quote", insert: "> " },
  { id: "code", label: "code", description: "Code fence", insert: "```\n\n```\n" },
  { id: "table", label: "table", description: "Empty table", insert: "| Column | Column |\n| --- | --- |\n| | |\n" },
  { id: "divider", label: "divider", description: "Horizontal rule", insert: "\n---\n" },
  { id: "date", label: "date", description: "Today's date", insert: new Date().toISOString().slice(0, 10) },
]

/*
 * SlashComposer — type `/` at the end of the draft (or press the Slash
 * button) to filter insert commands in an inline panel. Enter inserts the
 * command's text in place of the typed token; Escape dismisses.
 */
function SlashComposer({
  label = "Draft",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Write, then type / for blocks…",
  commands = DEFAULT_COMMANDS,
  onCommandSelect,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: SlashComposerProps & SlashComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `slash-composer-${generatedId}`
  const listId = `${fieldId}-list`
  const [internal, setInternal] = React.useState(defaultValue)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const current = value ?? internal

  const slashIndex = current.lastIndexOf("/")
  const afterSlash = slashIndex >= 0 ? current.slice(slashIndex + 1) : null
  const atLineStart =
    slashIndex === 0 || (slashIndex > 0 && current[slashIndex - 1] === "\n")
  const query = afterSlash !== null && !/\s/.test(afterSlash) && atLineStart ? afterSlash : null
  const open = query !== null && !dismissed && !disabled
  const visible = open
    ? commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()))
    : []
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  // Keep the panel mounted through its collapse so the exit tween has content.
  const [present, setPresent] = React.useState(false)
  React.useEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    const timer = window.setTimeout(() => setPresent(false), 220)
    return () => window.clearTimeout(timer)
  }, [open])

  // Freeze the last shown frame for the exit tween.
  const lastShown = React.useRef<{ items: SlashComposerCommand[]; query: string | null; empty: boolean }>({
    items: [],
    query: null,
    empty: false,
  })
  if (open) lastShown.current = { items: visible, query, empty: visible.length === 0 }
  const shown = open ? { items: visible, query, empty: visible.length === 0 } : lastShown.current

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(command: SlashComposerCommand) {
    set(`${current.slice(0, slashIndex)}${command.insert}`)
    setActiveIndex(0)
    onCommandSelect?.(command)
    textareaRef.current?.focus()
  }

  function startSlash() {
    const prefix = current === "" || current.endsWith("\n") ? "" : "\n"
    set(`${current}${prefix}/`)
    setDismissed(false)
    setActiveIndex(0)
    textareaRef.current?.focus()
  }

  return (
    <div data-slot="slash-composer" className={cn(slashComposerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={fieldId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Type / on a new line; arrows move, Enter inserts.</p>
        </div>
        <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={startSlash} className="max-sm:min-h-11">
          <Terminal weight="light" data-icon="inline-start" />
          Slash
        </Button>
      </div>

      <Textarea
        ref={textareaRef}
        id={fieldId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        className="overscroll-contain"
        role="combobox"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined
        }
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

      {present ? (
        <div
          aria-hidden={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <ul
              id={listId}
              role="listbox"
              aria-label="Insert blocks"
              className="s02-list-in max-h-48 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1"
            >
              {shown.empty ? (
                <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">No commands match /{shown.query ?? ""}</li>
              ) : (
                shown.items.map((command, index) => (
                  <li key={command.id}>
                    <button
                      type="button"
                      id={`${listId}-opt-${command.id}`}
                      role="option"
                      tabIndex={-1}
                      aria-selected={open && index === clampedIndex}
                      onClick={() => pick(command)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] max-sm:min-h-11",
                        open && index === clampedIndex ? "bg-accent text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <span className="font-dotmatrix text-brand">/{command.label}</span>
                      {command.description ? <span className="truncate text-xs">{command.description}</span> : null}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}

      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground" aria-live="polite">
        {current.length} chars
      </p>
    </div>
  )
}

export { SlashComposer }
