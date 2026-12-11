import * as React from "react"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../command/command"
import { Chip } from "../chip/chip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface MultiSelectOption {
  value: string
  label: string
}

function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select options…",
  className,
}: {
  options: MultiSelectOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [open, setOpen] = React.useState(false)
  const selected = value ?? internal

  function toggle(optionValue: string) {
    const next = selected.includes(optionValue)
      ? selected.filter((v) => v !== optionValue)
      : [...selected, optionValue]
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function remove(optionValue: string) {
    const next = selected.filter((v) => v !== optionValue)
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const selectedOptions = options.filter((option) =>
    selected.includes(option.value),
  )

  return (
    <div data-slot="multi-select" className={cn("grid max-w-sm gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="min-h-11 w-full touch-manipulation justify-between font-normal duration-[120ms] active:scale-[0.98]"
            />
          }
        >
          <span className="truncate">
            {selected.length > 0 ? (
              <>
                <span
                  key={selected.length}
                  data-slot="multi-select-count"
                  data-count={selected.length}
                  className="s02-pop-in inline-block tabular-nums"
                  style={{ animationDuration: "250ms" }}
                >
                  {selected.length}
                </span>{" "}
                selected
              </>
            ) : (
              placeholder
            )}
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0" align="start">
          <Command>
            <CommandInput placeholder="Search options…" />
            <CommandList>
              <CommandEmpty>No options found.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const checked = selected.includes(option.value)
                  return (
                    <CommandItem
                      key={option.value}
                      value={option.label}
                      className="min-h-11 touch-manipulation transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none data-highlighted:translate-x-0.5 active:scale-[0.98]"
                      onSelect={() => toggle(option.value)}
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
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {selectedOptions.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {selectedOptions.map((option) => (
            <Chip
              key={option.value}
              variant="secondary"
              className="s02-pop-in"
              style={{ animationDuration: "200ms" }}
              onRemove={() => remove(option.value)}
              removeLabel={`Remove ${option.label}`}
            >
              {option.label}
            </Chip>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { MultiSelect }
export type { MultiSelectOption }
