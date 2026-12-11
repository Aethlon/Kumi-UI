"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Chip } from "../chip/chip"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../command/command"
import { Label } from "../label/label"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"

const multiSelectFieldVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type MultiSelectFieldVariantProps = VariantProps<typeof multiSelectFieldVariants>

export interface MultiSelectFieldOption {
  value: string
  label: string
  group?: string
  disabled?: boolean
}

export const DEFAULT_MULTI_SELECT_FIELD_OPTIONS: MultiSelectFieldOption[] = [
  { value: "design", label: "Design", group: "Teams" },
  { value: "engineering", label: "Engineering", group: "Teams" },
  { value: "research", label: "Research", group: "Teams" },
  { value: "product", label: "Product", group: "Teams" },
  { value: "marketing", label: "Marketing", group: "Teams" },
  { value: "support", label: "Support", group: "Teams" },
  { value: "data", label: "Data", group: "Topics" },
  { value: "ai", label: "AI", group: "Topics" },
  { value: "api", label: "API", group: "Topics" },
  { value: "web", label: "Web", group: "Topics" },
  { value: "mobile", label: "Mobile", group: "Topics" },
  { value: "security", label: "Security", group: "Topics" },
  { value: "docs", label: "Docs", group: "Topics" },
  { value: "qa", label: "QA", group: "Topics" },
  { value: "release", label: "Release", group: "Topics" },
  { value: "infra", label: "Infra", group: "Topics" },
  { value: "growth", label: "Growth", group: "Topics" },
  { value: "brand", label: "Brand", group: "Topics" },
  { value: "sales", label: "Sales", group: "Teams" },
  { value: "ops", label: "Ops", group: "Teams" },
  { value: "legal", label: "Legal", group: "Teams" },
  { value: "finance", label: "Finance", group: "Teams" },
  { value: "people", label: "People", group: "Teams" },
  { value: "analytics", label: "Analytics", group: "Topics" },
]

export interface MultiSelectFieldProps extends VariantProps<typeof multiSelectFieldVariants> {
  label?: string
  options?: MultiSelectFieldOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  /** Caps the number of selected values; further options disable. */
  maxSelected?: number
  disabled?: boolean
  id?: string
  className?: string
}

const labelClassName = "font-normal normal-case tracking-normal"

function MultiSelectField({
  label,
  options = DEFAULT_MULTI_SELECT_FIELD_OPTIONS,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select options",
  searchPlaceholder = "Search options…",
  maxSelected,
  disabled,
  id,
  className,
  size,
}: MultiSelectFieldProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `multi-select-field-${reactId}`
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [open, setOpen] = React.useState(false)
  const selected = value ?? internal
  const atMax = maxSelected !== undefined && selected.length >= maxSelected

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function toggle(optionValue: string) {
    if (selected.includes(optionValue)) {
      commit(selected.filter((entry) => entry !== optionValue))
    } else if (!atMax) {
      commit([...selected, optionValue])
    }
  }

  function remove(optionValue: string) {
    commit(selected.filter((entry) => entry !== optionValue))
  }

  const selectedOptions = options.filter((option) => selected.includes(option.value))
  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: MultiSelectFieldOption[] }> = []
    const byLabel = new Map<string, { label: string; items: MultiSelectFieldOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Options"
      let group = byLabel.get(groupLabel)
      if (!group) {
        group = { label: groupLabel, items: [] }
        byLabel.set(groupLabel, group)
        ordered.push(group)
      }
      group.items.push(option)
    }
    return ordered
  }, [options])

  return (
    <div
      data-slot="multi-select-field"
      data-disabled={disabled || undefined}
      className={cn(multiSelectFieldVariants({ size }), className)}
    >
      {label ? (
        <Label htmlFor={triggerId} className={labelClassName}>
          {label}
        </Label>
      ) : null}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={triggerId}
              variant="outline"
              disabled={disabled}
              aria-label={
                label
                  ? `${label}: ${selected.length > 0 ? `${selected.length} selected` : placeholder}`
                  : undefined
              }
              className="min-h-11 w-full touch-manipulation justify-between font-normal duration-[120ms] active:scale-[0.98]"
            />
          }
        >
          <span className="truncate">
            {selected.length > 0 ? `${selected.length} selected` : placeholder}
          </span>
          <ChevronDownIcon
            className={cn(
              "shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </PopoverTrigger>
        <PopoverContent className="w-64 max-w-[calc(100vw-2rem)] p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} aria-label="Search options" />
            <CommandList>
              <CommandEmpty>No options found.</CommandEmpty>
              {groups.map((group) => (
                <CommandGroup key={group.label} heading={group.label}>
                  {group.items.map((option) => {
                    const checked = selected.includes(option.value)
                    return (
                      <CommandItem
                        key={option.value}
                        value={option.label}
                        disabled={option.disabled || (atMax && !checked)}
                        onSelect={() => toggle(option.value)}
                        className="min-h-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground active:scale-[0.98]"
                      >
                        <Checkbox
                          checked={checked}
                          tabIndex={-1}
                          aria-hidden
                          className="pointer-events-none"
                        />
                        {option.label}
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {selectedOptions.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedOptions.map((option) => (
            <Chip
              key={option.value}
              variant="secondary"
              className="s02-pop-in"
              style={{ animationDuration: "200ms" }}
              onRemove={disabled ? undefined : () => remove(option.value)}
              removeLabel={`Remove ${option.label}`}
            >
              {option.label}
            </Chip>
          ))}
          {!disabled ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="min-h-11 touch-manipulation duration-[120ms] active:scale-[0.98] sm:min-h-8"
              onClick={() => commit([])}
            >
              Clear all
            </Button>
          ) : null}
        </div>
      ) : null}
      {selected.length > 0 ? (
        <p
          key={selected.length}
          data-slot="multi-select-field-readout"
          data-count={selected.length}
          aria-live="polite"
          className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          {selected.length}
          {maxSelected !== undefined ? `/${maxSelected}` : ""} SELECTED
        </p>
      ) : null}
    </div>
  )
}

export { MultiSelectField, multiSelectFieldVariants }
