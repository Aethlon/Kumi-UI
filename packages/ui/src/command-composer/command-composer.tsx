import * as React from "react"
import { SearchIcon as MagnifyingGlass, TerminalIcon as Terminal } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { commandComposerVariants, type CommandComposerVariantProps } from "./command-composer.variants"
import type { CommandComposerCommand, CommandComposerProps } from "./command-composer.types"

const DEFAULT_COMMANDS: CommandComposerCommand[] = [
  { id: "summarize", label: "summarize", description: "Condense the draft" },
  { id: "bulletize", label: "bulletize", description: "Turn paragraphs into bullets" },
  { id: "formal", label: "formal", description: "Rewrite in a formal tone" },
  { id: "shorten", label: "shorten", description: "Make it shorter" },
  { id: "expand", label: "expand", description: "Add supporting detail" },
  { id: "translate", label: "translate", description: "Translate the draft" },
]

/*
 * CommandComposer — search a command list, pick with click/Enter (arrows
 * move), and append `/command ` to the draft. Recent picks stay as badges.
 */
function CommandComposer({
  label = "Command",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, picked commands appear here…",
  commands = DEFAULT_COMMANDS,
  onCommandSelect,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: CommandComposerProps & CommandComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `command-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const searchId = `${fieldId}-search`
  const listId = `${fieldId}-list`
  const [internal, setInternal] = React.useState(defaultValue)
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [recent, setRecent] = React.useState<CommandComposerCommand[]>([])
  const current = value ?? internal

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\//, "")
    if (q === "") return commands
    return commands.filter((command) => command.label.toLowerCase().includes(q))
  }, [commands, query])
  const clampedIndex = visible.length === 0 ? 0 : Math.min(activeIndex, visible.length - 1)

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(command: CommandComposerCommand) {
    const insertion = command.insert ?? `/${command.label} `
    const separator = current === "" || current.endsWith(" ") || current.endsWith("\n") ? "" : " "
    setText(`${current}${separator}${insertion}`)
    setRecent((prev) => [command, ...prev.filter((c) => c.id !== command.id)].slice(0, 3))
    onCommandSelect?.(command)
  }

  return (
    <div data-slot="command-composer" className={cn(commandComposerVariants({ variant, size }), className)} {...props}>
      <div className="min-w-0">
        <label htmlFor={textId} className="text-sm font-normal text-foreground">
          {label}
        </label>
        <p className="text-xs font-normal text-muted-foreground">Search a command, then pick it to append it to the draft.</p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={searchId} className="text-xs font-normal text-muted-foreground">
          Search commands
        </label>
        <div className="relative">
          <MagnifyingGlass
            weight="light"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={searchId}
            value={query}
            disabled={disabled}
            placeholder="Type to filter, e.g. summ…"
            className="pl-9 font-dotmatrix"
            role="combobox"
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-expanded={visible.length > 0}
            aria-controls={listId}
            aria-activedescendant={visible[clampedIndex] ? `${listId}-opt-${visible[clampedIndex].id}` : undefined}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault()
                setActiveIndex((i) => (visible.length === 0 ? 0 : (i + 1) % visible.length))
              } else if (event.key === "ArrowUp") {
                event.preventDefault()
                setActiveIndex((i) => (visible.length === 0 ? 0 : (i - 1 + visible.length) % visible.length))
              } else if (event.key === "Enter" && visible[clampedIndex]) {
                event.preventDefault()
                pick(visible[clampedIndex])
              } else if (event.key === "Escape" && query !== "") {
                event.preventDefault()
                setQuery("")
                setActiveIndex(0)
              }
            }}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p
          role="status"
          className="s02-pop-in rounded-lg border border-border/35 bg-muted/40 px-3 py-3 text-sm font-normal text-muted-foreground"
        >
          No commands match “{query}”.
        </p>
      ) : (
        <ul
          id={listId}
          role="listbox"
          aria-label="Commands"
          className="s02-list-in max-h-52 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1"
        >
          {visible.map((command, index) => (
            <li key={command.id}>
              <button
                type="button"
                id={`${listId}-opt-${command.id}`}
                role="option"
                aria-selected={index === clampedIndex}
                disabled={disabled}
                onClick={() => pick(command)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  "flex min-h-11 w-full touch-manipulation items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50 sm:min-h-8",
                  index === clampedIndex ? "bg-accent text-foreground" : "text-muted-foreground",
                )}
              >
                <Terminal weight="light" aria-hidden="true" className="size-4 shrink-0 text-brand" />
                <span className="font-dotmatrix">/{command.label}</span>
                {command.description ? <span className="truncate text-xs">{command.description}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      )}

      {recent.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5" aria-live="polite">
          <span className="font-dotmatrix text-xs text-muted-foreground">recent</span>
          {recent.map((command) => (
            <Badge key={command.id} variant="outline" className="s02-pop-in font-dotmatrix">
              /{command.label}
            </Badge>
          ))}
        </div>
      ) : null}

      <label htmlFor={textId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={textId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
        className="overscroll-contain"
      />
    </div>
  )
}

export { CommandComposer }
