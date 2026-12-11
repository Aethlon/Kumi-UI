"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowsLeftRightIcon } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"

const coordinateInputVariants = cva("grid w-full gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type CoordinateInputVariantProps = VariantProps<typeof coordinateInputVariants>

export interface CoordinatePairValue {
  x: string
  y: string
}

export interface CoordinateInputProps extends VariantProps<typeof coordinateInputVariants> {
  label?: string
  xLabel?: string
  yLabel?: string
  value?: CoordinatePairValue
  defaultValue?: CoordinatePairValue
  onValueChange?: (value: CoordinatePairValue) => void
  disabled?: boolean
  id?: string
  className?: string
}

/** Parses a pasted "x, y" pair. Returns null when either side is not a finite number. */
export function parseCoordinatePair(text: string): CoordinatePairValue | null {
  const parts = text.split(",").map((part) => part.trim())
  if (parts.length !== 2) return null
  const [x, y] = parts
  if (x === "" || y === "" || !Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) return null
  return { x, y }
}

/** Formats a pair as "x, y", or an empty string when either side is invalid. */
export function formatCoordinatePair(value: CoordinatePairValue): string {
  if (!isValidCoordinatePair(value)) return ""
  return `${value.x.trim()}, ${value.y.trim()}`
}

export function isValidCoordinatePair(value: CoordinatePairValue): boolean {
  return (
    value.x.trim() !== "" &&
    value.y.trim() !== "" &&
    Number.isFinite(Number(value.x)) &&
    Number.isFinite(Number(value.y))
  )
}

const labelClassName = "font-normal normal-case tracking-normal"

function CoordinateInput({
  label,
  xLabel = "X",
  yLabel = "Y",
  value,
  defaultValue,
  onValueChange,
  disabled,
  id,
  className,
  size,
}: CoordinateInputProps) {
  const reactId = React.useId().replace(/:/g, "")
  const prefix = id ?? `coordinate-input-${reactId}`
  const xId = `${prefix}-x`
  const yId = `${prefix}-y`
  const errorId = `${prefix}-error`
  const [internal, setInternal] = React.useState<CoordinatePairValue>(defaultValue ?? { x: "", y: "" })
  const [touched, setTouched] = React.useState(false)
  const current = value ?? internal
  const valid = isValidCoordinatePair(current)
  const showError = touched && !valid
  const xInvalid = current.x.trim() !== "" && !Number.isFinite(Number(current.x))
  const yInvalid = current.y.trim() !== "" && !Number.isFinite(Number(current.y))

  function update(next: CoordinatePairValue) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function swap() {
    update({ x: current.y, y: current.x })
  }

  return (
    <div
      data-slot="coordinate-input"
      data-disabled={disabled || undefined}
      className={cn(coordinateInputVariants({ size }), className)}
    >
      {label ? <Label className={labelClassName}>{label}</Label> : null}
      <div className="flex items-end gap-2">
        <div className="grid min-w-0 flex-1 gap-1">
          <Label htmlFor={xId} className={labelClassName}>
            {xLabel}
          </Label>
          <Input
            id={xId}
            inputMode="decimal"
            value={current.x}
            disabled={disabled}
            placeholder="0.000"
            className="min-h-11 sm:min-h-9"
            aria-invalid={(showError && xInvalid) || undefined}
            aria-describedby={showError ? errorId : undefined}
            onChange={(event) => update({ ...current, x: event.target.value })}
            onBlur={() => setTouched(true)}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Swap X and Y"
          disabled={disabled}
          onClick={swap}
          className="min-h-11 min-w-11 shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98]"
        >
          <ArrowsLeftRightIcon
            size={16}
            weight="light"
            aria-hidden="true"
            className="transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none group-hover/button:rotate-180"
          />
        </Button>
        <div className="grid min-w-0 flex-1 gap-1">
          <Label htmlFor={yId} className={labelClassName}>
            {yLabel}
          </Label>
          <Input
            id={yId}
            inputMode="decimal"
            value={current.y}
            disabled={disabled}
            placeholder="0.000"
            className="min-h-11 sm:min-h-9"
            aria-invalid={(showError && yInvalid) || undefined}
            aria-describedby={showError ? errorId : undefined}
            onChange={(event) => update({ ...current, y: event.target.value })}
            onBlur={() => setTouched(true)}
          />
        </div>
      </div>
      <div
        data-slot="coordinate-input-message"
        data-open={(valid || showError) || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          valid || showError ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {valid ? (
            <p data-slot="coordinate-input-readout" aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
              <span aria-hidden className="mr-1.5 inline-block size-1.5 rounded-full bg-rx-emerald align-middle" />
              X {current.x.trim()} · Y {current.y.trim()}
            </p>
          ) : showError ? (
            <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              Enter both coordinates as numbers, for example 12.500, -3.250.
            </p>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { CoordinateInput, coordinateInputVariants }
