"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { GlobeIcon } from "@phosphor-icons/react"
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


const timezoneSelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type TimezoneSelectVariantProps = VariantProps<typeof timezoneSelectVariants>

export interface TimezoneOption {
  /** IANA zone identifier, e.g. "America/New_York". */
  value: string
  /** Display name; defaults to the IANA identifier. */
  label?: string
  /** Fixed standard-time offset label, e.g. "UTC-05:00". DST is not applied. */
  offset: string
  /** Region grouping shown as the popup group label, e.g. "Americas". */
  group?: string
  disabled?: boolean
}

export const DEFAULT_TIMEZONE_OPTIONS: TimezoneOption[] = [
  { value: "UTC", label: "UTC", offset: "UTC+00:00", group: "Universal" },
  { value: "Pacific/Honolulu", label: "Honolulu", offset: "UTC-10:00", group: "Americas" },
  { value: "America/Anchorage", label: "Anchorage", offset: "UTC-09:00", group: "Americas" },
  { value: "America/Los_Angeles", label: "Los Angeles", offset: "UTC-08:00", group: "Americas" },
  { value: "America/Tijuana", label: "Tijuana", offset: "UTC-08:00", group: "Americas" },
  { value: "America/Denver", label: "Denver", offset: "UTC-07:00", group: "Americas" },
  { value: "America/Chicago", label: "Chicago", offset: "UTC-06:00", group: "Americas" },
  { value: "America/Mexico_City", label: "Mexico City", offset: "UTC-06:00", group: "Americas" },
  { value: "America/New_York", label: "New York", offset: "UTC-05:00", group: "Americas" },
  { value: "America/Sao_Paulo", label: "São Paulo", offset: "UTC-03:00", group: "Americas" },
  { value: "Europe/London", label: "London", offset: "UTC+00:00", group: "Europe" },
  { value: "Europe/Dublin", label: "Dublin", offset: "UTC+00:00", group: "Europe" },
  { value: "Europe/Berlin", label: "Berlin", offset: "UTC+01:00", group: "Europe" },
  { value: "Europe/Madrid", label: "Madrid", offset: "UTC+01:00", group: "Europe" },
  { value: "Africa/Lagos", label: "Lagos", offset: "UTC+01:00", group: "Africa & Middle East" },
  { value: "Africa/Cairo", label: "Cairo", offset: "UTC+02:00", group: "Africa & Middle East" },
  { value: "Europe/Istanbul", label: "Istanbul", offset: "UTC+03:00", group: "Europe" },
  { value: "Asia/Dubai", label: "Dubai", offset: "UTC+04:00", group: "Asia & Pacific" },
  { value: "Asia/Karachi", label: "Karachi", offset: "UTC+05:00", group: "Asia & Pacific" },
  { value: "Asia/Kolkata", label: "Kolkata", offset: "UTC+05:30", group: "Asia & Pacific" },
  { value: "Asia/Dhaka", label: "Dhaka", offset: "UTC+06:00", group: "Asia & Pacific" },
  { value: "Asia/Bangkok", label: "Bangkok", offset: "UTC+07:00", group: "Asia & Pacific" },
  { value: "Asia/Singapore", label: "Singapore", offset: "UTC+08:00", group: "Asia & Pacific" },
  { value: "Asia/Shanghai", label: "Shanghai", offset: "UTC+08:00", group: "Asia & Pacific" },
  { value: "Asia/Tokyo", label: "Tokyo", offset: "UTC+09:00", group: "Asia & Pacific" },
  { value: "Asia/Seoul", label: "Seoul", offset: "UTC+09:00", group: "Asia & Pacific" },
  { value: "Australia/Adelaide", label: "Adelaide", offset: "UTC+09:30", group: "Asia & Pacific" },
  { value: "Australia/Sydney", label: "Sydney", offset: "UTC+10:00", group: "Asia & Pacific" },
  { value: "Pacific/Auckland", label: "Auckland", offset: "UTC+12:00", group: "Asia & Pacific" },
]


export interface TimezoneSelectProps extends VariantProps<typeof timezoneSelectVariants> {
  options?: TimezoneOption[]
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
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"

function TimezoneSelect({
  options = DEFAULT_TIMEZONE_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select a timezone",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: TimezoneSelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `timezone-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: TimezoneOption[] }> = []
    const byLabel = new Map<string, { label: string; items: TimezoneOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Zones"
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
      data-slot="timezone-select"
      data-value={selected ?? undefined}
      data-disabled={disabled || undefined}
      className={cn(timezoneSelectVariants({ size }), className)}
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
          aria-label={ariaLabel ?? label ?? "Timezone@"}
        >
          <GlobeIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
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
                    <span className="truncate">{option.label ?? option.value}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{option.offset}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout && selectedOption ? (
        <p
          data-slot="timezone-select-readout"
          data-value={selectedOption.value}
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
            <span key={selectedOption.value} className="s02-pop-in inline-block" style={{ animationDuration: "200ms" }}>
              {selectedOption.offset} / {selectedOption.value.toUpperCase()}
            </span>
          </span>
        </p>
      ) : null}
    </div>
  )
}

export { TimezoneSelect, timezoneSelectVariants }
