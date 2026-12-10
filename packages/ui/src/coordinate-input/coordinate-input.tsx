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
          className="shrink-0"
        >
          <ArrowsLeftRightIcon size={16} weight="light" aria-hidden="true" />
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
            aria-invalid={(showError && yInvalid) || undefined}
            aria-describedby={showError ? errorId : undefined}
            onChange={(event) => update({ ...current, y: event.target.value })}
            onBlur={() => setTouched(true)}
          />
        </div>
      </div>
      {valid ? (
        <p data-slot="coordinate-input-readout" aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          X {current.x.trim()} · Y {current.y.trim()}
        </p>
      ) : showError ? (
        <p id={errorId} role="alert" className="text-xs font-normal text-destructive">
          Enter both coordinates as numbers, for example 12.500, -3.250.
        </p>
      ) : null}
    </div>
  )
}

export { CoordinateInput, coordinateInputVariants }
