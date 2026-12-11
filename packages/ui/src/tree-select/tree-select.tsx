import * as React from "react"

import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { treeSelectVariants, type TreeSelectVariantProps } from "./tree-select.variants"
import type { TreeSelectProps, TreeSelectOption } from "./tree-select.types"

interface FlatRow {
  option: TreeSelectOption
  depth: number
}

function flatten(options: TreeSelectOption[], depth = 0): FlatRow[] {
  return options.flatMap((option) => [
    { option, depth },
    ...(option.children ? flatten(option.children, depth + 1) : []),
  ])
}

function TreeSelect({
  id, label = "Select", options, value, defaultValue = "", onValueChange,
  placeholder = "Select a node", disabled, className, emptyText = "No matching nodes.",
  variant, size,
}: TreeSelectProps & TreeSelectVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const listId = `${inputId}-listbox`
  const [internal, setInternal] = React.useState(defaultValue)
  const selectedValue = value ?? internal
  const rows = React.useMemo(() => flatten(options), [options])
  const selected = rows.find((r) => r.option.value === selectedValue)?.option
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [present, setPresent] = React.useState(false)
  const closeTimer = React.useRef<number | null>(null)
  const [highlight, setHighlight] = React.useState(0)

  React.useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    },
    [],
  )

  // Presence: the listbox stays mounted for the 200ms exit tween
  // (`s02-menu-out`, driven by data-closed) before unmounting. Under
  // reduced motion it unmounts instantly, at the same end state.
  function openList() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    setPresent(true)
    setOpen(true)
  }

  function closeList() {
    setOpen(false)
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    const reduceMotion =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) {
      setPresent(false)
      return
    }
    closeTimer.current = window.setTimeout(() => setPresent(false), 200)
  }

  const visible = query.trim()
    ? rows.filter((r) => r.option.label.toLowerCase().includes(query.trim().toLowerCase()))
    : rows
  const displayValue = open ? query : (selected?.label ?? "")
  const rowCount = visible.length

  function commit(option: TreeSelectOption) {
    if (value === undefined) setInternal(option.value)
    onValueChange?.(option.value)
    setQuery(option.label)
    closeList()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (disabled) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      openList()
      if (rowCount > 0) setHighlight((h) => (h + 1) % rowCount)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      openList()
      if (rowCount > 0) setHighlight((h) => (h - 1 + rowCount) % rowCount)
    } else if (e.key === "Enter" && open) {
      e.preventDefault()
      const row = visible[highlight]
      if (row && !row.option.disabled) commit(row.option)
    } else if (e.key === "Escape" && open) {
      e.preventDefault()
      closeList()
      setQuery(selected?.label ?? "")
    }
  }

  const activeId = open && rowCount > 0 ? `${inputId}-option-${highlight}` : undefined

  return (
    <div
      data-slot="tree-select"
      data-open={open || undefined}
      className={cn(treeSelectVariants({ variant, size }), className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          closeList()
          setQuery(selected?.label ?? "")
        }
      }}
    >
      {label ? (
        <label htmlFor={inputId} className="text-sm font-normal text-foreground">
          {label}
        </label>
      ) : null}
      <div className="relative">
        <Input
          id={inputId}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          value={displayValue}
          className="pr-9"
          onFocus={() => {
            openList()
            setQuery(selected?.label ?? "")
            setHighlight(0)
          }}
          onChange={(e) => {
            setQuery(e.target.value)
            openList()
            setHighlight(0)
          }}
          onKeyDown={handleKeyDown}
        />
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
        {present && !disabled ? (
          <div
            id={listId}
            role="listbox"
            aria-label={label}
            data-slot="tree-select-listbox"
            data-open={open || undefined}
            data-closed={!open || undefined}
            className={cn(
              "absolute top-full right-0 left-0 z-10 mt-1 max-h-64 origin-top overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)] data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
              !open && "pointer-events-none",
            )}
          >
            {visible.map((row, i) => (
              <button
                key={row.option.value}
                id={`${inputId}-option-${i}`}
                type="button"
                role="option"
                aria-selected={row.option.value === selectedValue}
                aria-level={row.depth + 1}
                disabled={row.option.disabled}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => commit(row.option)}
                style={{ paddingLeft: `${0.5 + row.depth * 1.25}rem` }}
                className={cn(
                  "flex min-h-11 w-full touch-manipulation items-center gap-2 rounded-md py-1.5 pr-2 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50 sm:min-h-9",
                  highlight === i ? "bg-accent text-foreground translate-x-0.5" : "text-muted-foreground",
                )}
              >
                <span className="flex-1 truncate">{row.option.label}</span>
                {row.option.value === selectedValue ? <CheckIcon aria-hidden className="s02-check-pop shrink-0 text-brand" /> : null}
              </button>
            ))}
            {visible.length === 0 ? (
              <div role="option" aria-selected={false} aria-disabled="true" className="px-2 py-3 text-center text-sm font-normal text-muted-foreground select-none">
                {emptyText}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {selected ? (
        <span role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {selected.label.toUpperCase()}
        </span>
      ) : null}
    </div>
  )
}

export { TreeSelect }
