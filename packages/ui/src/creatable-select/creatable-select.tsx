import * as React from "react"
import { Plus } from "@phosphor-icons/react"

import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { creatableSelectVariants, type CreatableSelectVariantProps } from "./creatable-select.variants"
import type { CreatableSelectProps } from "./creatable-select.types"

function CreatableSelect({
  id, label = "Select", options, value, defaultValue = "", onValueChange, onCreate,
  placeholder = "Select or type to create", disabled, className, createLabel,
  emptyText = "No matching options.", variant, size,
}: CreatableSelectProps & CreatableSelectVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const listId = `${inputId}-listbox`
  const [internal, setInternal] = React.useState(defaultValue)
  const selectedValue = value ?? internal
  const selected = options.find((o) => o.value === selectedValue)
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [highlight, setHighlight] = React.useState(0)

  const trimmed = query.trim()
  const filtered = trimmed
    ? options.filter((o) => o.label.toLowerCase().includes(trimmed.toLowerCase()))
    : options
  const showCreate =
    trimmed.length > 0 &&
    !options.some((o) => o.label.toLowerCase() === trimmed.toLowerCase())
  const rowCount = filtered.length + (showCreate ? 1 : 0)
  const displayValue = open ? query : (selected?.label ?? selectedValue ?? "")

  function commit(next: string, display: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    setQuery(display)
    setOpen(false)
  }

  function createFromQuery() {
    if (!trimmed || disabled) return
    onCreate?.(trimmed)
    commit(trimmed, trimmed)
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
      if (showCreate && highlight === filtered.length) createFromQuery()
      else {
        const option = filtered[highlight]
        if (option && !option.disabled) commit(option.value, option.label)
      }
    } else if (e.key === "Escape" && open) {
      e.preventDefault()
      setOpen(false)
      setQuery(selected?.label ?? selectedValue ?? "")
    }
  }

  const activeId =
    open && rowCount > 0
      ? highlight < filtered.length
        ? `${inputId}-option-${highlight}`
        : `${inputId}-option-create`
      : undefined

  return (
    <div
      data-slot="creatable-select"
      className={cn(creatableSelectVariants({ variant, size }), className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false)
          setQuery(selected?.label ?? selectedValue ?? "")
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
          className="min-h-11 pr-9 sm:min-h-9"
          onFocus={() => {
            setOpen(true)
            setQuery(selected?.label ?? selectedValue ?? "")
            setHighlight(0)
          }}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setHighlight(0)
          }}
          onKeyDown={handleKeyDown}
        />
        <ChevronDownIcon
          className={cn(
            "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
        {open && !disabled ? (
          <div
            id={listId}
            role="listbox"
            aria-label={label}
            data-open={open || undefined}
            data-closed={open ? undefined : true}
            className="s02-menu-in absolute top-full right-0 left-0 z-10 mt-1 max-h-56 max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)] motion-reduce:animate-none"
          >
            {filtered.map((option, i) => (
              <button
                key={option.value}
                id={`${inputId}-option-${i}`}
                type="button"
                role="option"
                aria-selected={option.value === selectedValue}
                disabled={option.disabled}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => commit(option.value, option.label)}
                className={cn(
                  "flex min-h-11 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50",
                  highlight === i && open ? "bg-accent text-foreground translate-x-0.5" : "text-muted-foreground",
                )}
              >
                <span className="flex-1 truncate">{option.label}</span>
                {option.value === selectedValue ? <CheckIcon className="shrink-0 text-brand" /> : null}
              </button>
            ))}
            {showCreate ? (
              <button
                id={`${inputId}-option-create`}
                type="button"
                role="option"
                aria-selected={false}
                onMouseEnter={() => setHighlight(filtered.length)}
                onClick={createFromQuery}
                className={cn(
                  "flex min-h-11 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                  highlight === filtered.length && open ? "bg-accent text-foreground translate-x-0.5" : "text-muted-foreground",
                )}
              >
                <Plus size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
                <span className="flex-1 truncate">
                  {createLabel ? createLabel(trimmed) : `Create "${trimmed}"`}
                </span>
              </button>
            ) : null}
            {filtered.length === 0 && !showCreate ? (
              <div role="option" aria-selected={false} aria-disabled="true" className="px-2 py-3 text-center text-sm font-normal text-muted-foreground select-none">
                {emptyText}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <div
        data-slot="creatable-select-message"
        data-open={selectedValue ? true : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          selectedValue ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {selectedValue ? (
            <span role="status" className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
              {(selected?.label ?? selectedValue).toUpperCase()}
            </span>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { CreatableSelect }
