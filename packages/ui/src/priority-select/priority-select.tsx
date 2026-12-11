"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { FlagIcon } from "@phosphor-icons/react"
import { Label } from "../label/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Badge } from "../badge/badge"

const prioritySelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type PrioritySelectVariantProps = VariantProps<typeof prioritySelectVariants>

export type PriorityTone = "rose" | "amber" | "brand" | "muted"

export interface PriorityOption {
  value: string
  label: string
  /** Short code shown in a Badge, e.g. "P1". */
  code: string
  tone?: PriorityTone
  group?: string
  disabled?: boolean
}

export const DEFAULT_PRIORITY_OPTIONS: PriorityOption[] = [
  { value: "urgent", label: "Urgent", code: "P0", tone: "rose", group: "Priority" },
  { value: "high", label: "High", code: "P1", tone: "amber", group: "Priority" },
  { value: "normal", label: "Normal", code: "P2", tone: "brand", group: "Priority" },
  { value: "low", label: "Low", code: "P3", tone: "muted", group: "Priority" },
]

const priorityToneClasses: Record<PriorityTone, string> = {
  rose: "bg-rx-rose",
  amber: "bg-rx-amber",
  brand: "bg-brand",
  muted: "bg-muted-foreground",
}

export interface PrioritySelectProps extends VariantProps<typeof prioritySelectVariants> {
  options?: PriorityOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  /** Show the dotmatrix readout under the trigger. */
  showReadout?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  name?: string
}

const selectItemClassName =
  "pointer-coarse:min-h-11 data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground active:scale-[0.99] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"

function PrioritySelect({
  options = DEFAULT_PRIORITY_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select priority",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: PrioritySelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `priority-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: PriorityOption[] }> = []
    const byLabel = new Map<string, { label: string; items: PriorityOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Priority"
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
      data-slot="priority-select"
      data-disabled={disabled || undefined}
      className={cn(prioritySelectVariants({ size }), className)}
    >
      {label ? (
        <Label htmlFor={triggerId} className="font-normal normal-case tracking-normal">
          {label}
        </Label>
      ) : null}
      <Select value={selected} disabled={disabled} onValueChange={handleValueChange} name={name}>
        <SelectTrigger
          id={triggerId}
          size={size === "sm" ? "sm" : "default"}
          className="w-full min-w-0"
          aria-label={ariaLabel ?? label ?? "Priority"}
        >
          <FlagIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  data-tone={option.tone ?? "brand"}
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", priorityToneClasses[option.tone ?? "brand"])} />
                    <span className="truncate">{option.label}</span>
                    <Badge variant="outline" className="font-dotmatrix">{option.code}</Badge>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout ? (
        <div
          data-slot="priority-select-readout-reveal"
          aria-hidden={!selectedOption || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            selectedOption ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <p
            data-slot="priority-select-readout"
            aria-live="polite"
            className="min-h-0 overflow-hidden font-dotmatrix text-xs text-muted-foreground"
          >
            {selectedOption ? `${selectedOption.code} / ${selectedOption.label.toUpperCase()}` : " "}
          </p>
        </div>
      ) : null}
    </div>
  )
}

export { PrioritySelect, prioritySelectVariants }
