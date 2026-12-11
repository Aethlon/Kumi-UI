import * as React from "react"
import {
  SearchIcon as MagnifyingGlass,
  WarningCircleIcon as WarningCircle,
  XIcon as X,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { searchFieldVariants, type SearchFieldVariantProps } from "./search-field.variants"
import type { SearchFieldProps } from "./search-field.types"

function validateSearchValue(value: string, options?: { required?: boolean }): string | null {
  if (!value.trim()) return options?.required ? "Enter a search term." : null
  return null
}

function SearchField({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  shortcut,
  loading = false,
  onChange,
  onBlur,
  onKeyDown,
  onValueChange,
  onClear,
  onSearch,
  required,
  placeholder = "Search…",
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: SearchFieldProps & SearchFieldVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal
  const hasValue = current.length > 0

  const validationError = validateSearchValue(current, { required })
  const shownError = error ?? (touched ? validationError : undefined)
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  function setRef(node: HTMLInputElement | null) {
    inputRef.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node
  }

  function clear() {
    if (value === undefined) setInternal("")
    onClear?.()
    onValueChange?.("")
    const input = inputRef.current
    onChange?.({
      target: { ...(input ? { name: input.name, id: input.id } : {}), value: "" },
      currentTarget: { ...(input ? { name: input.name, id: input.id } : {}), value: "" },
    } as React.ChangeEvent<HTMLInputElement>)
    inputRef.current?.focus()
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternal(event.target.value)
    onChange?.(event)
    onValueChange?.(event.target.value)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setTouched(true)
    onBlur?.(event)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === "Enter") {
      event.preventDefault()
      onSearch?.(current)
    } else if (event.key === "Escape" && hasValue) {
      event.preventDefault()
      clear()
    }
  }

  return (
    <div
      data-slot="search-field"
      data-has-value={hasValue || undefined}
      data-loading={loading || undefined}
      data-invalid={shownError ? true : undefined}
      role="search"
      className={cn(searchFieldVariants({ size }), className)}
    >
      {label ? (
        <label htmlFor={id} className="text-sm font-normal text-foreground">
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose"> *</span>
          ) : null}
        </label>
      ) : null}
      <InputGroup>
        <InputGroupAddon align="inline-start">
          {loading ? (
            <span aria-hidden className="size-3.5 animate-spin rounded-full border border-muted-foreground/40 border-t-foreground motion-reduce:animate-none" />
          ) : (
            <MagnifyingGlass size={16} weight="light" aria-hidden />
          )}
        </InputGroupAddon>
        <InputGroupInput
          ref={setRef}
          id={id}
          type="search"
          inputMode="search"
          autoComplete="off"
          value={current}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={shownError ? true : ariaInvalid}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={cn("appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden", inputClassName)}
          {...props}
        />
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-destructive">
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : hasValue ? (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              onClick={clear}
              aria-label="Clear search"
              className="s02-pop-in min-h-11 min-w-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:min-h-9 sm:min-w-9"
            >
              <X size={16} weight="light" aria-hidden />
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
      <div
        data-slot="search-field-message"
        data-open={shownError || hint ? true : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { SearchField }

