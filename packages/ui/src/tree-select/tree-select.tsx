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
  const [highlight, setHighlight] = React.useState(0)

  const visible = query.trim()
    ? rows.filter((r) => r.option.label.toLowerCase().includes(query.trim().toLowerCase()))
    : rows
  const displayValue = open ? query : (selected?.label ?? "")
  const rowCount = visible.length

  function commit(option: TreeSelectOption) {
    if (value === undefined) setInternal(option.value)
    onValueChange?.(option.value)
    setQuery(option.label)
    setOpen(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (disabled) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setOpen(true)
      if (rowCount > 0) setHighlight((h) => (h + 1) % rowCount)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setOpen(true)
      if (rowCount > 0) setHighlight((h) => (h - 1 + rowCount) % rowCount)
    } else if (e.key === "Enter" && open) {
      e.preventDefault()
      const row = visible[highlight]
      if (row && !row.option.disabled) commit(row.option)
    } else if (e.key === "Escape" && open) {
      e.preventDefault()
      setOpen(false)
      setQuery(selected?.label ?? "")
    }
  }

  const activeId = open && rowCount > 0 ? `${inputId}-option-${highlight}` : undefined

  return (
    <div
      data-slot="tree-select"
      className={cn(treeSelectVariants({ variant, size }), className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false)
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
            setOpen(true)
            setQuery(selected?.label ?? "")
            setHighlight(0)
          }}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setHighlight(0)
          }}
          onKeyDown={handleKeyDown}
        />
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground" />
        {open && !disabled ? (
          <div
            id={listId}
            role="listbox"
            aria-label={label}
            className="absolute top-full right-0 left-0 z-10 mt-1 max-h-64 overflow-y-auto rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)]"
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
                  "flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                  highlight === i ? "bg-accent text-foreground translate-x-0.5" : "text-muted-foreground",
                )}
              >
                <span className="flex-1 truncate">{row.option.label}</span>
                {row.option.value === selectedValue ? <CheckIcon className="shrink-0 text-brand" /> : null}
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
