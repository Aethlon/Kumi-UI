"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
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

const statusSelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type StatusSelectVariantProps = VariantProps<typeof statusSelectVariants>

export type StatusTone = "rose" | "amber" | "emerald" | "brand" | "sky" | "muted"

export interface StatusOption {
  value: string
  label: string
  /** Short code shown in a Badge, e.g. "RUN". */
  code: string
  tone?: StatusTone
  group?: string
  disabled?: boolean
}

export const DEFAULT_STATUS_OPTIONS: StatusOption[] = [
  { value: "backlog", label: "Backlog", code: "BACKLOG", tone: "muted", group: "Status" },
  { value: "queued", label: "Queued", code: "QUEUED", tone: "sky", group: "Status" },
  { value: "running", label: "Running", code: "RUNNING", tone: "emerald", group: "Status" },
  { value: "waiting", label: "Waiting", code: "WAITING", tone: "amber", group: "Status" },
  { value: "needs-you", label: "Needs you", code: "NEEDS YOU", tone: "rose", group: "Status" },
  { value: "paused", label: "Paused", code: "PAUSED", tone: "muted", group: "Status" },
  { value: "done", label: "Done", code: "DONE", tone: "brand", group: "Status" },
  { value: "failed", label: "Failed", code: "FAILED", tone: "rose", group: "Status" },
  { value: "cancelled", label: "Cancelled", code: "CANCELLED", tone: "muted", group: "Status" },
]

const statusToneClasses: Record<StatusTone, string> = {
  rose: "bg-rx-rose",
  amber: "bg-rx-amber",
  emerald: "bg-rx-emerald",
  brand: "bg-brand",
  sky: "bg-rx-sky",
  muted: "bg-muted-foreground",
}

export interface StatusSelectProps extends VariantProps<typeof statusSelectVariants> {
  options?: StatusOption[]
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
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)]"

function StatusSelect({
  options = DEFAULT_STATUS_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select status",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: StatusSelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `status-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: StatusOption[] }> = []
    const byLabel = new Map<string, { label: string; items: StatusOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Status"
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
      data-slot="status-select"
      data-value={selected ?? undefined}
      data-disabled={disabled || undefined}
      className={cn(statusSelectVariants({ size }), className)}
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
          aria-label={ariaLabel ?? label ?? "Status@"}
        >
          <span
            aria-hidden="true"
            data-slot="status-select-dot"
            data-tone={selectedOption?.tone ?? "muted"}
            className={cn(
              "size-2 shrink-0 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              statusToneClasses[selectedOption?.tone ?? "muted"],
            )}
          />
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
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", statusToneClasses[option.tone ?? "muted"])} />
                    <span className="truncate">{option.label}</span>
                    <Badge variant="outline" className="font-dotmatrix">{option.code}</Badge>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout && selectedOption ? (
        <p
          key={selectedOption.value}
          data-slot="status-select-readout"
          data-status={selectedOption.value}
          className="s02-pop-in font-dotmatrix text-xs text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          {selectedOption.code} / {selectedOption.label.toUpperCase()}
        </p>
      ) : null}
    </div>
  )
}

export { StatusSelect, statusSelectVariants }
