import * as React from "react"

import { cn } from "@kumi/utils"

import { QuantityStepper } from "../quantity-stepper/quantity-stepper"
import { seatPickerVariants, type SeatPickerVariantProps } from "./seat-picker.variants"
import type { SeatPickerProps } from "./seat-picker.types"

function formatMoney(currency: string, amount: number) {
  return `${currency}${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
}

function SeatPicker({
  id, label = "Seats", pricePerSeat, currency = "$", minSeats = 1, maxSeats = 50,
  value, defaultValue = 1, onValueChange, disabled, className, variant, size,
}: SeatPickerProps & SeatPickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const seats = value ?? internal
  const total = seats * pricePerSeat
  return (
    <div data-slot="seat-picker" data-seats={seats} data-total={total} className={cn(seatPickerVariants({ variant, size }), className)}>
      <QuantityStepper
        id={id}
        label={label}
        value={seats}
        min={minSeats}
        max={maxSeats}
        disabled={disabled}
        onValueChange={(next) => {
          if (value === undefined) setInternal(next)
          onValueChange?.(next)
        }}
      />
      <div className="grid gap-1 border-t border-border/35 pt-3">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {seats} × {formatMoney(currency, pricePerSeat)} / SEAT
        </p>
        <p role="status" className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-normal text-muted-foreground">Total</span>
          <span key={total} className="s02-pop-in inline-block font-dotmatrix text-base text-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">{formatMoney(currency, total)}</span>
        </p>
      </div>
    </div>
  )
}

export { SeatPicker }
