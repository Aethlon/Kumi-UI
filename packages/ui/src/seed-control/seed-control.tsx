import * as React from "react"
import {
  DiceSixIcon as DiceSix,
  LockSimpleIcon as LockSimple,
  LockSimpleOpenIcon as LockSimpleOpen,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Switch } from "../switch/switch"
import { seedControlVariants, type SeedControlVariantProps } from "./seed-control.variants"
import type { SeedControlProps } from "./seed-control.types"

function randomSeed(): number {
  return Math.floor(Math.random() * 1_000_000_000)
}

function SeedControl({
  className,
  variant,
  size,
  value,
  defaultValue = 42107,
  onValueChange,
  locked,
  defaultLocked = false,
  onLockedChange,
  disabled = false,
  label = "Seed",
  id,
  ...props
}: SeedControlProps & SeedControlVariantProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [internalLocked, setInternalLocked] = React.useState(defaultLocked)
  const seed = value ?? internalValue
  const isLocked = locked ?? internalLocked
  const controlsDisabled = disabled || isLocked

  function commit(next: number) {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  function toggleLocked(next: boolean) {
    if (locked === undefined) setInternalLocked(next)
    onLockedChange?.(next)
  }

  function handleInput(event: React.ChangeEvent<HTMLInputElement>) {
    const digits = event.target.value.replace(/[^0-9]/g, "")
    if (digits === "") {
      commit(0)
      return
    }
    const parsed = Number.parseInt(digits, 10)
    if (Number.isFinite(parsed)) commit(Math.min(parsed, 999_999_999))
  }

  return (
    <div data-slot="seed-control" className={cn(seedControlVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-sm font-normal text-foreground">{label}</label>
        <span
          data-slot="seed-control-state"
          aria-live="polite"
          className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isLocked ? "bg-rx-amber" : "bg-rx-sky",
            )}
          />
          {isLocked ? "LOCKED" : "FREE"}
        </span>
      </div>
      <div className="flex min-w-0 items-center gap-1.5">
        <Input
          id={inputId}
          type="text"
          inputMode="numeric"
          aria-describedby={`${inputId}-hint`}
          value={String(seed)}
          onChange={handleInput}
          disabled={controlsDisabled}
          className="min-w-0 flex-1 font-dotmatrix tabular-nums"
        />
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label="Randomize seed"
          title="Randomize seed"
          disabled={controlsDisabled}
          onClick={() => commit(randomSeed())}
        >
          <DiceSix size={16} weight="light" aria-hidden />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Switch checked={isLocked} onCheckedChange={toggleLocked} disabled={disabled} aria-label="Lock seed" />
        <span className="flex items-center gap-1 text-sm font-normal text-muted-foreground">
          {isLocked ? <LockSimple size={16} weight="light" aria-hidden /> : <LockSimpleOpen size={16} weight="light" aria-hidden />}
          {isLocked ? "Seed locked for reproducibility" : "Lock to reproduce this exact result"}
        </span>
      </div>
      <p id={`${inputId}-hint`} className="font-dotmatrix text-[0.65rem] text-muted-foreground">
        0–999,999,999 · DICE ROLLS A NEW SEED
      </p>
    </div>
  )
}

export { SeedControl }
