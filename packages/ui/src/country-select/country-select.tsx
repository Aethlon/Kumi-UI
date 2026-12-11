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


const countrySelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type CountrySelectVariantProps = VariantProps<typeof countrySelectVariants>

export interface CountryOption {
  /** ISO 3166-1 alpha-2 code, e.g. "US". */
  value: string
  label: string
  /** International dialling code, e.g. "+1". */
  dialCode: string
  group?: string
  disabled?: boolean
}

export const DEFAULT_COUNTRY_OPTIONS: CountryOption[] = [
  { value: "US", label: "United States", dialCode: "+1", group: "Americas" },
  { value: "CA", label: "Canada", dialCode: "+1", group: "Americas" },
  { value: "MX", label: "Mexico", dialCode: "+52", group: "Americas" },
  { value: "BR", label: "Brazil", dialCode: "+55", group: "Americas" },
  { value: "AR", label: "Argentina", dialCode: "+54", group: "Americas" },
  { value: "CL", label: "Chile", dialCode: "+56", group: "Americas" },
  { value: "GB", label: "United Kingdom", dialCode: "+44", group: "Europe" },
  { value: "IE", label: "Ireland", dialCode: "+353", group: "Europe" },
  { value: "FR", label: "France", dialCode: "+33", group: "Europe" },
  { value: "DE", label: "Germany", dialCode: "+49", group: "Europe" },
  { value: "ES", label: "Spain", dialCode: "+34", group: "Europe" },
  { value: "IT", label: "Italy", dialCode: "+39", group: "Europe" },
  { value: "NL", label: "Netherlands", dialCode: "+31", group: "Europe" },
  { value: "SE", label: "Sweden", dialCode: "+46", group: "Europe" },
  { value: "NO", label: "Norway", dialCode: "+47", group: "Europe" },
  { value: "DK", label: "Denmark", dialCode: "+45", group: "Europe" },
  { value: "FI", label: "Finland", dialCode: "+358", group: "Europe" },
  { value: "IN", label: "India", dialCode: "+91", group: "Asia & Pacific" },
  { value: "JP", label: "Japan", dialCode: "+81", group: "Asia & Pacific" },
  { value: "KR", label: "South Korea", dialCode: "+82", group: "Asia & Pacific" },
  { value: "CN", label: "China", dialCode: "+86", group: "Asia & Pacific" },
  { value: "SG", label: "Singapore", dialCode: "+65", group: "Asia & Pacific" },
  { value: "AU", label: "Australia", dialCode: "+61", group: "Asia & Pacific" },
  { value: "NZ", label: "New Zealand", dialCode: "+64", group: "Asia & Pacific" },
  { value: "AE", label: "United Arab Emirates", dialCode: "+971", group: "Africa & Middle East" },
  { value: "SA", label: "Saudi Arabia", dialCode: "+966", group: "Africa & Middle East" },
  { value: "EG", label: "Egypt", dialCode: "+20", group: "Africa & Middle East" },
  { value: "ZA", label: "South Africa", dialCode: "+27", group: "Africa & Middle East" },
  { value: "NG", label: "Nigeria", dialCode: "+234", group: "Africa & Middle East" },
  { value: "KE", label: "Kenya", dialCode: "+254", group: "Africa & Middle East" },
]


export interface CountrySelectProps extends VariantProps<typeof countrySelectVariants> {
  options?: CountryOption[]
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
  "min-h-11 active:scale-[0.98] data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"

function CountrySelect({
  options = DEFAULT_COUNTRY_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select a country",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: CountrySelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `country-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: CountryOption[] }> = []
    const byLabel = new Map<string, { label: string; items: CountryOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Countries"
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
      data-slot="country-select"
      data-disabled={disabled || undefined}
      className={cn(countrySelectVariants({ size }), className)}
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
          className="min-h-11 w-full min-w-0 sm:min-h-9"
          aria-label={ariaLabel ?? label ?? "Country@"}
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
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{option.label}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{option.value} {option.dialCode}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout ? (
        <div
          data-slot="country-select-message"
          data-open={selectedOption ? true : undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            selectedOption ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            {selectedOption ? (
              <p data-slot="country-select-readout" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
                {selectedOption.value} / {selectedOption.dialCode}
              </p>
            ) : (
              <span aria-hidden className="block text-xs">&nbsp;</span>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { CountrySelect, countrySelectVariants }
