/* oxlint-disable react/only-export-components -- public validators/formatters are part of the documented API */
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"

const latLongInputVariants = cva("grid w-full gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type LatLongInputVariantProps = VariantProps<typeof latLongInputVariants>

export interface LatLongValue {
  latitude: string
  longitude: string
}

export interface LatLongInputProps extends VariantProps<typeof latLongInputVariants> {
  label?: string
  latitudeLabel?: string
  longitudeLabel?: string
  value?: LatLongValue
  defaultValue?: LatLongValue
  onValueChange?: (value: LatLongValue) => void
  /** Fired alongside onValueChange with the pair validity. */
  onValidityChange?: (valid: boolean, value: LatLongValue) => void
  disabled?: boolean
  id?: string
  className?: string
}

export function validateLatitude(value: string): boolean {
  if (value.trim() === "") return false
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= -90 && parsed <= 90
}

export function validateLongitude(value: string): boolean {
  if (value.trim() === "") return false
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= -180 && parsed <= 180
}

export function isValidLatLong(value: LatLongValue): boolean {
  return validateLatitude(value.latitude) && validateLongitude(value.longitude)
}

/** Hemisphere letter for a signed degree value, e.g. "N" / "S". */
export function hemisphereFor(value: number, positive: string, negative: string): string {
  return value < 0 ? negative : positive
}

/** Formats decimal degrees as DMS, e.g. `51° 30′ 26.6″ N`. Returns "" for non-finite input. */
export function formatDMS(value: number, positive: string, negative: string): string {
  if (!Number.isFinite(value)) return ""
  const absolute = Math.abs(value)
  const degrees = Math.floor(absolute)
  const minutesFloat = (absolute - degrees) * 60
  const minutes = Math.floor(minutesFloat)
  const seconds = (minutesFloat - minutes) * 60
  return `${degrees}° ${minutes}′ ${seconds.toFixed(1)}″ ${hemisphereFor(value, positive, negative)}`
}

const labelClassName = "font-normal normal-case tracking-normal"

interface CoordinateFieldProps {
  id: string
  label: string
  value: string
  placeholder: string
  disabled?: boolean
  invalid: boolean
  errorId?: string
  hemisphere: string
  onChange: (next: string) => void
  onBlur: () => void
}

function CoordinateField({ id, label, value, placeholder, disabled, invalid, errorId, hemisphere, onChange, onBlur }: CoordinateFieldProps) {
  return (
    <div className="grid min-w-0 gap-1">
      <Label htmlFor={id} className={labelClassName}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={errorId}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className="pointer-coarse:min-h-11 pr-8 font-dotmatrix transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
        <span
          key={hemisphere}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-dotmatrix text-xs text-muted-foreground animate-[s02-fade-in_150ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {hemisphere}
        </span>
      </div>
    </div>
  )
}

function LatLongInput({
  label,
  latitudeLabel = "Latitude",
  longitudeLabel = "Longitude",
  value,
  defaultValue,
  onValueChange,
  onValidityChange,
  disabled,
  id,
  className,
  size,
}: LatLongInputProps) {
  const reactId = React.useId().replace(/:/g, "")
  const prefix = id ?? `lat-long-input-${reactId}`
  const latId = `${prefix}-latitude`
  const lngId = `${prefix}-longitude`
  const latErrorId = `${prefix}-latitude-error`
  const lngErrorId = `${prefix}-longitude-error`
  const [internal, setInternal] = React.useState<LatLongValue>(defaultValue ?? { latitude: "", longitude: "" })
  const [touched, setTouched] = React.useState<{ latitude: boolean; longitude: boolean }>({ latitude: false, longitude: false })
  const current = value ?? internal
  const latValid = validateLatitude(current.latitude)
  const lngValid = validateLongitude(current.longitude)
  const bothValid = latValid && lngValid
  const showLatError = (touched.latitude || touched.longitude) && current.latitude.trim() !== "" && !latValid
  const showLngError = (touched.latitude || touched.longitude) && current.longitude.trim() !== "" && !lngValid

  function update(next: LatLongValue) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    onValidityChange?.(validateLatitude(next.latitude) && validateLongitude(next.longitude), next)
  }

  return (
    <div
      data-slot="lat-long-input"
      data-disabled={disabled || undefined}
      className={cn(latLongInputVariants({ size }), className)}
    >
      {label ? <Label className={labelClassName}>{label}</Label> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <CoordinateField
          id={latId}
          label={latitudeLabel}
          value={current.latitude}
          placeholder="51.5074"
          disabled={disabled}
          invalid={showLatError}
          errorId={showLatError ? latErrorId : undefined}
          hemisphere={hemisphereFor(Number(current.latitude) || 0, "N", "S")}
          onChange={(next) => update({ ...current, latitude: next })}
          onBlur={() => setTouched((prev) => ({ ...prev, latitude: true }))}
        />
        <CoordinateField
          id={lngId}
          label={longitudeLabel}
          value={current.longitude}
          placeholder="-0.1278"
          disabled={disabled}
          invalid={showLngError}
          errorId={showLngError ? lngErrorId : undefined}
          hemisphere={hemisphereFor(Number(current.longitude) || 0, "E", "W")}
          onChange={(next) => update({ ...current, longitude: next })}
          onBlur={() => setTouched((prev) => ({ ...prev, longitude: true }))}
        />
      </div>
      <div
        data-slot="lat-long-input-feedback"
        data-open={showLatError || showLngError || bothValid ? true : undefined}
        data-closed={!showLatError && !showLngError && !bothValid ? true : undefined}
        aria-hidden={!showLatError && !showLngError && !bothValid || undefined}
        inert={!showLatError && !showLngError && !bothValid || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          showLatError || showLngError || bothValid ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {showLatError ? (
            <p id={latErrorId} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              Latitude must be a number between -90 and 90.
            </p>
          ) : null}
          {showLngError ? (
            <p id={lngErrorId} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              Longitude must be a number between -180 and 180.
            </p>
          ) : null}
          {bothValid && !showLatError && !showLngError ? (
            <p data-slot="lat-long-input-readout" aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
              {formatDMS(Number(current.latitude), "N", "S")} · {formatDMS(Number(current.longitude), "E", "W")}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { LatLongInput, latLongInputVariants }
