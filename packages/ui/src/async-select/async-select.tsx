import * as React from "react"

import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Spinner } from "../spinner/spinner"
import { asyncSelectVariants, type AsyncSelectVariantProps } from "./async-select.variants"
import type { AsyncSelectProps, AsyncSelectOption } from "./async-select.types"

function AsyncSelect({
  id, label = "Search", options = [], loadOptions, debounceMs = 250, delayMs = 450,
  value, defaultValue = "", onValueChange, placeholder = "Type to search", disabled,
  className, emptyText = "No results found.", variant, size,
}: AsyncSelectProps & AsyncSelectVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const listId = `${inputId}-listbox`
  const [internal, setInternal] = React.useState(defaultValue)
  const selectedValue = value ?? internal
  const [query, setQuery] = React.useState("")
  const [selectedLabel, setSelectedLabel] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<AsyncSelectOption[]>([])
  const [highlight, setHighlight] = React.useState(0)
  // Presence: the popup stays mounted through its exit tween (data-closed)
  // and only unmounts once the menu-out duration has elapsed.
  const [visible, setVisible] = React.useState(false)
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const aliveRef = React.useRef(true)
  const optionsRef = React.useRef(options)
  optionsRef.current = options
  const loadOptionsRef = React.useRef(loadOptions)
  loadOptionsRef.current = loadOptions

  React.useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
      if (debounceRef.current) clearTimeout(debounceRef.current)
      if (pendingRef.current) clearTimeout(pendingRef.current)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  React.useEffect(() => {
    if (open) {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      setVisible(true)
      return
    }
    if (!visible) return
    closeTimerRef.current = setTimeout(() => setVisible(false), 200)
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [open, visible])

  React.useEffect(() => {
    if (!open) return
    setLoading(true)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    let cancelled = false
    debounceRef.current = setTimeout(() => {
      const resolve = (next: AsyncSelectOption[]) => {
        if (cancelled || !aliveRef.current) return
        setResults(next)
        setLoading(false)
        setHighlight(0)
      }
      const loader = loadOptionsRef.current
      if (loader) {
        loader(query).then(resolve).catch(() => resolve([]))
      } else {
        const q = query.trim().toLowerCase()
        const source = optionsRef.current
        pendingRef.current = setTimeout(() => {
          resolve(q ? source.filter((o) => o.label.toLowerCase().includes(q)) : [...source])
        }, delayMs)
      }
    }, debounceMs)
    return () => {
      cancelled = true
      if (debounceRef.current) clearTimeout(debounceRef.current)
      if (pendingRef.current) clearTimeout(pendingRef.current)
    }
  }, [open, query, debounceMs, delayMs])

  // A controlled/default value resolves its label from `options` too, so the
  // closed input and readout show the selection even before a local commit.
  const derivedLabel = options.find((o) => o.value === selectedValue)?.label ?? ""
  const shownLabel = selectedLabel || derivedLabel
  const displayValue = open ? query : shownLabel
  const rowCount = results.length

  function commit(option: AsyncSelectOption) {
    if (value === undefined) setInternal(option.value)
    onValueChange?.(option.value)
    setSelectedLabel(option.label)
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
      const option = results[highlight]
      if (option && !option.disabled) commit(option)
    } else if (e.key === "Escape" && open) {
      e.preventDefault()
      setOpen(false)
      setQuery(shownLabel)
    }
  }

  const activeId = open && rowCount > 0 ? `${inputId}-option-${highlight}` : undefined

  return (
    <div
      data-slot="async-select"
      className={cn(asyncSelectVariants({ variant, size }), className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false)
          setQuery(shownLabel)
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
          aria-busy={loading || undefined}
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          value={displayValue}
          className="pr-9"
          onFocus={() => {
            setOpen(true)
            setQuery(shownLabel)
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
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
        {(open || visible) && !disabled ? (
          <div
            id={listId}
            role="listbox"
            aria-label={label}
            aria-busy={loading || undefined}
            data-open={open || undefined}
            data-closed={!open || undefined}
            className="absolute top-full right-0 left-0 z-10 mt-1 max-h-56 max-w-[calc(100vw-1.5rem)] origin-top overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)] data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none"
          >
            {loading ? (
              <div role="option" aria-selected={false} aria-disabled="true" data-slot="async-select-loading" className="flex items-center gap-2 px-2 py-2 text-sm font-normal text-muted-foreground select-none">
                <Spinner aria-hidden className="size-4" />
                <span>Searching…</span>
              </div>
            ) : (
              <>
                {results.map((option, i) => (
                  <button
                    key={option.value}
                    id={`${inputId}-option-${i}`}
                    type="button"
                    role="option"
                    aria-selected={option.value === selectedValue}
                    disabled={option.disabled}
                    onMouseEnter={() => setHighlight(i)}
                    onClick={() => commit(option)}
                    className={cn(
                      "flex min-h-11 w-full touch-manipulation items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 sm:min-h-9 [&_svg]:size-4",
                      highlight === i ? "bg-accent text-foreground translate-x-0.5" : "text-muted-foreground",
                    )}
                  >
                    <span className="flex-1 truncate">{option.label}</span>
                    {option.value === selectedValue ? <CheckIcon aria-hidden className="s02-check-pop shrink-0 text-brand" /> : null}
                  </button>
                ))}
                {results.length === 0 ? (
                  <div role="option" aria-selected={false} aria-disabled="true" className="px-2 py-3 text-center text-sm font-normal text-muted-foreground select-none">
                    {emptyText}
                  </div>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </div>
      <span role="status" className="sr-only">
        {loading ? "Searching options" : open && results.length > 0 ? `${results.length} results available` : ""}
      </span>
      {selectedValue ? (
        <span key={shownLabel} className="s02-pop-in font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none">{shownLabel.toUpperCase()}</span>
      ) : null}
    </div>
  )
}

export { AsyncSelect }
