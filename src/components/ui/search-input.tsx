import * as React from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { SearchIcon, XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function SearchInput({
  className,
  value,
  defaultValue,
  onValueChange,
  onChange,
  placeholder = "Search…",
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "onValueChange"> & {
  onValueChange?: (value: string) => void
}) {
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
    onValueChange?.("")
    onChange?.({
      target: { value: "" },
      currentTarget: { value: "" },
    } as React.ChangeEvent<HTMLInputElement>)
  }

  // Gradient fill + ring + corners on focus-within are inherited from InputGroup; aria-invalid (via props below) suppresses them there.
  return (
    <InputGroup className={cn("max-w-sm", className)}>
      <InputGroupAddon align="inline-start">
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        value={current}
        onChange={handleChange}
        placeholder={placeholder}
        {...props}
      />
      {hasValue ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" onClick={clear} aria-label="Clear search">
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

export { SearchInput }
