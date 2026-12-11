"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"

const addressInputVariants = cva("grid w-full gap-3 font-normal", {
  variants: {
    size: {
      sm: "gap-2",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type AddressInputVariantProps = VariantProps<typeof addressInputVariants>

export interface AddressValue {
  street: string
  city: string
  region: string
  postcode: string
}

export const EMPTY_ADDRESS: AddressValue = { street: "", city: "", region: "", postcode: "" }

export interface AddressInputProps extends VariantProps<typeof addressInputVariants> {
  label?: string
  value?: AddressValue
  defaultValue?: AddressValue
  onValueChange?: (value: AddressValue) => void
  disabled?: boolean
  id?: string
  className?: string
}

/** A postcode is plausible when it has at least 3 alphanumeric characters (letters, digits, spaces, hyphens). */
export function isValidAddressPostcode(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length >= 3 && /^[A-Za-z0-9][A-Za-z0-9\s-]*$/.test(trimmed)
}

export function isCompleteAddress(value: AddressValue): boolean {
  return value.street.trim() !== "" && value.city.trim() !== "" && isValidAddressPostcode(value.postcode)
}

const labelClassName = "font-normal normal-case tracking-normal"

type AddressFieldKey = keyof AddressValue

function AddressInput({
  label,
  value,
  defaultValue,
  onValueChange,
  disabled,
  id,
  className,
  size,
}: AddressInputProps) {
  const reactId = React.useId().replace(/:/g, "")
  const prefix = id ?? `address-input-${reactId}`
  const [internal, setInternal] = React.useState<AddressValue>(defaultValue ?? EMPTY_ADDRESS)
  const [touchedPostcode, setTouchedPostcode] = React.useState(false)
  const current = value ?? internal
  const postcodeInvalid = current.postcode.trim() !== "" && !isValidAddressPostcode(current.postcode)
  const showPostcodeError = touchedPostcode && postcodeInvalid
  const postcodeErrorId = `${prefix}-postcode-error`

  function update(field: AddressFieldKey, next: string) {
    const nextValue = { ...current, [field]: next }
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const fields: Array<{
    key: AddressFieldKey
    label: string
    placeholder: string
    span?: boolean
    invalid?: boolean
    errorId?: string
    autoComplete: string
  }> = [
    { key: "street", label: "Street address", placeholder: "14 Camden Yard", span: true, autoComplete: "street-address" },
    { key: "city", label: "City", placeholder: "London", autoComplete: "address-level2" },
    { key: "region", label: "State / region", placeholder: "Greater London", autoComplete: "address-level1" },
    {
      key: "postcode",
      label: "Postcode",
      placeholder: "NW1 8QU",
      invalid: showPostcodeError,
      errorId: showPostcodeError ? postcodeErrorId : undefined,
      autoComplete: "postal-code",
    },
  ]

  return (
    <div
      data-slot="address-input"
      data-disabled={disabled || undefined}
      className={cn(addressInputVariants({ size }), className)}
    >
      {label ? <Label className={labelClassName}>{label}</Label> : null}
      <div className="grid gap-3 sm:grid-cols-2 max-sm:[&_input]:min-h-11">
        {fields.map((field) => (
          <div key={field.key} className={cn("grid min-w-0 gap-1", field.span && "sm:col-span-2")}>
            <Label htmlFor={`${prefix}-${field.key}`} className={labelClassName}>
              {field.label}
            </Label>
            <Input
              id={`${prefix}-${field.key}`}
              value={current[field.key]}
              placeholder={field.placeholder}
              disabled={disabled}
              autoComplete={field.autoComplete}
              aria-invalid={field.invalid || undefined}
              aria-describedby={field.errorId}
              onChange={(event) => update(field.key, event.target.value)}
              onBlur={() => {
                if (field.key === "postcode") setTouchedPostcode(true)
              }}
            />
          </div>
        ))}
        {showPostcodeError ? (
          <p id={postcodeErrorId} role="alert" className="s02-pop-in text-xs font-normal text-destructive motion-reduce:animate-none sm:col-span-2">
            <span aria-hidden className="mr-1.5 inline-block size-1.5 rounded-full bg-destructive align-middle" />
            Enter a valid postcode (at least 3 letters or digits).
          </p>
        ) : null}
        {isCompleteAddress(current) ? (
          <p
            data-slot="address-input-readout"
            aria-live="polite"
            className="s02-pop-in flex flex-wrap items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none sm:col-span-2"
          >
            <span aria-hidden className="inline-block size-1.5 shrink-0 rounded-full bg-rx-emerald" />
            <span>
              COMPLETE / {current.street.trim().toUpperCase()} / {current.city.trim().toUpperCase()}
              {current.region.trim() ? ` / ${current.region.trim().toUpperCase()}` : ""} / {current.postcode.trim().toUpperCase()}
            </span>
          </p>
        ) : null}
      </div>
    </div>
  )
}

export { AddressInput, addressInputVariants }
