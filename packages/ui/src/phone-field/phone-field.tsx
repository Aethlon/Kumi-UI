"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { PhoneIcon } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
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

const phoneFieldVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type PhoneFieldVariantProps = VariantProps<typeof phoneFieldVariants>

export interface PhoneCountryOption {
  /** ISO 3166-1 alpha-2 code, e.g. "US". */
  value: string
  label: string
  /** International dialling code, e.g. "+1". */
  dialCode: string
  group?: string
  disabled?: boolean
}

export interface PhoneFieldValue {
  countryCode: string
  dialCode: string
  number: string
}

export const DEFAULT_PHONE_COUNTRIES: PhoneCountryOption[] = [
  { value: "US", label: "United States", dialCode: "+1", group: "Americas" },
  { value: "CA", label: "Canada", dialCode: "+1", group: "Americas" },
  { value: "MX", label: "Mexico", dialCode: "+52", group: "Americas" },
  { value: "BR", label: "Brazil", dialCode: "+55", group: "Americas" },
  { value: "GB", label: "United Kingdom", dialCode: "+44", group: "Europe" },
  { value: "IE", label: "Ireland", dialCode: "+353", group: "Europe" },
  { value: "FR", label: "France", dialCode: "+33", group: "Europe" },
  { value: "DE", label: "Germany", dialCode: "+49", group: "Europe" },
  { value: "ES", label: "Spain", dialCode: "+34", group: "Europe" },
  { value: "IT", label: "Italy", dialCode: "+39", group: "Europe" },
  { value: "NL", label: "Netherlands", dialCode: "+31", group: "Europe" },
  { value: "IN", label: "India", dialCode: "+91", group: "Asia & Pacific" },
  { value: "JP", label: "Japan", dialCode: "+81", group: "Asia & Pacific" },
  { value: "KR", label: "South Korea", dialCode: "+82", group: "Asia & Pacific" },
  { value: "CN", label: "China", dialCode: "+86", group: "Asia & Pacific" },
  { value: "SG", label: "Singapore", dialCode: "+65", group: "Asia & Pacific" },
  { value: "AU", label: "Australia", dialCode: "+61", group: "Asia & Pacific" },
  { value: "AE", label: "United Arab Emirates", dialCode: "+971", group: "Africa & Middle East" },
  { value: "ZA", label: "South Africa", dialCode: "+27", group: "Africa & Middle East" },
  { value: "NG", label: "Nigeria", dialCode: "+234", group: "Africa & Middle East" },
]

export interface PhoneFieldProps extends VariantProps<typeof phoneFieldVariants> {
  label?: string
  countries?: PhoneCountryOption[]
  value?: PhoneFieldValue
  defaultValue?: Partial<PhoneFieldValue>
  onValueChange?: (value: PhoneFieldValue) => void
  disabled?: boolean
  showReadout?: boolean
  id?: string
  className?: string
}

/** Groups national digits as 3-3-4-… for a calm, scannable readout. */
export function formatPhoneNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 15)
  const chunks: string[] = []
  let rest = digits
  for (const size of [3, 3, 4]) {
    if (rest.length <= size) break
    chunks.push(rest.slice(0, size))
    rest = rest.slice(size)
  }
  if (rest) chunks.push(rest)
  return chunks.join(" ")
}

export function validatePhoneNumber(number: string): boolean {
  const digits = number.replace(/\D/g, "")
  return digits.length >= 7 && digits.length <= 15
}

const labelClassName = "font-normal normal-case tracking-normal"
const selectItemClassName =
  "min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground active:scale-[0.98]"

function PhoneField({
  label = "Phone",
  countries = DEFAULT_PHONE_COUNTRIES,
  value,
  defaultValue,
  onValueChange,
  disabled,
  showReadout = true,
  id,
  className,
  size,
}: PhoneFieldProps) {
  const reactId = React.useId().replace(/:/g, "")
  const prefix = id ?? `phone-field-${reactId}`
  const numberId = `${prefix}-number`
  const errorId = `${prefix}-error`
  const [internal, setInternal] = React.useState<PhoneFieldValue>(() => ({
    countryCode: defaultValue?.countryCode ?? "US",
    dialCode: defaultValue?.dialCode ?? "+1",
    number: defaultValue?.number ?? "",
  }))
  const [touched, setTouched] = React.useState(false)
  const current = value ?? internal
  const valid = validatePhoneNumber(current.number)
  const showError = touched && current.number.trim() !== "" && !valid

  function update(next: PhoneFieldValue) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function handleCountryChange(next: unknown) {
    const code = next == null ? null : String(next)
    const option = countries.find((country) => country.value === code)
    if (!option) return
    update({ ...current, countryCode: option.value, dialCode: option.dialCode })
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: PhoneCountryOption[] }> = []
    const byLabel = new Map<string, { label: string; items: PhoneCountryOption[] }>()
    for (const option of countries) {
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
  }, [countries])

  return (
    <div
      data-slot="phone-field"
      data-disabled={disabled || undefined}
      data-valid={valid || undefined}
      className={cn(phoneFieldVariants({ size }), className)}
    >
      <Label htmlFor={numberId} className={labelClassName}>
        {label}
      </Label>
      <div className="flex min-w-0 items-start gap-2">
        <Select value={current.countryCode} disabled={disabled} onValueChange={handleCountryChange}>
          <SelectTrigger
            size={size === "sm" ? "sm" : "default"}
            className="min-h-11 w-28 shrink-0 touch-manipulation transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
            aria-label="Country calling code"
          >
            <PhoneIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
            <SelectValue placeholder="+1" />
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
                      <span className="font-dotmatrix">{option.dialCode}</span>
                      <span className="font-dotmatrix text-xs text-muted-foreground">{option.value}</span>
                      <span className="truncate text-xs text-muted-foreground">{option.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
        <Input
          id={numberId}
          type="tel"
          value={current.number}
          placeholder="415 555 2671"
          disabled={disabled}
          autoComplete="tel-national"
          inputMode="tel"
          className="min-h-11 min-w-0 flex-1 sm:min-h-9"
          aria-invalid={showError || undefined}
          aria-describedby={showError ? errorId : undefined}
          onChange={(event) => update({ ...current, number: formatPhoneNumber(event.target.value) })}
          onBlur={() => setTouched(true)}
        />
      </div>
      {showError ? (
        <p
          key="error"
          id={errorId}
          role="alert"
          className="s02-pop-in w-fit text-xs font-normal text-destructive"
          style={{ animationDuration: "200ms" }}
        >
          Enter 7 to 15 digits for the phone number.
        </p>
      ) : showReadout && valid ? (
        <p
          key={`${current.dialCode} ${current.number}`}
          data-slot="phone-field-readout"
          aria-live="polite"
          className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          {current.dialCode} {formatPhoneNumber(current.number)} · {current.countryCode}
        </p>
      ) : null}
    </div>
  )
}

export { PhoneField, phoneFieldVariants }
