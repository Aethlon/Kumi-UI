import * as React from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../input-group/input-group"
import { SearchIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue
      if (typeof ref === "function") ref(node)
      else (ref as React.MutableRefObject<T | null>).current = node
    }
  }
}

function SearchInput({
  className,
  value,
  defaultValue,
  onValueChange,
  onChange,
  onClear,
  onKeyDown,
  shortcut,
  loading = false,
  placeholder = "Search…",
  ref,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "onValueChange"> & {
  onValueChange?: (value: string) => void
  onClear?: () => void
  shortcut?: React.ReactNode
  loading?: boolean
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal
  const hasValue = String(current).length > 0

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternal(event.target.value)
    onChange?.(event)
    onValueChange?.(event.target.value)
  }

  function clear() {
    if (value === undefined) setInternal("")
    const input = inputRef.current
    onClear?.()
    onValueChange?.("")
    onChange?.({
      target: { ...(input ? { name: input.name, id: input.id } : {}), value: "" },
      currentTarget: { ...(input ? { name: input.name, id: input.id } : {}), value: "" },
    } as React.ChangeEvent<HTMLInputElement>)
    inputRef.current?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === "Escape" && hasValue) {
      event.preventDefault()
      event.stopPropagation()
      clear()
    }
  }

  return (
    <div data-slot="search-input" data-has-value={hasValue || undefined} data-loading={loading || undefined} className={cn("w-full max-w-sm", className)}>
      <InputGroup className="w-full">
        <InputGroupAddon align="inline-start">
          {loading ? (
            <span
              aria-hidden
              className="size-3.5 animate-spin rounded-full border border-muted-foreground/40 border-t-foreground motion-reduce:animate-none"
            />
          ) : (
            <SearchIcon />
          )}
        </InputGroupAddon>
        <InputGroupInput
          ref={mergeRefs(inputRef, ref)}
          type="search"
          value={current}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
          {...props}
        />
        {hasValue ? (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              onClick={clear}
              aria-label="Clear search"
              className="s02-pop-in min-h-11 min-w-11 touch-manipulation text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:min-h-9 sm:min-w-9"
            >
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        ) : shortcut ? (
          <InputGroupAddon align="inline-end">
            <kbd className="inline-flex h-5 items-center rounded bg-muted px-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
              {shortcut}
            </kbd>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
    </div>
  )
}

export { SearchInput }
