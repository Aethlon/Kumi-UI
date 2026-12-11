import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

const DEFAULT_PRESETS = [
  "#2dd4bf", "#38bdf8", "#34d399", "#a3e635",
  "#fbbf24", "#fb923c", "#fb7185", "#22d3ee",
  "#e4e4e7", "#a1a1aa", "#3f3f46", "#09090b",
]

const HEX_PATTERN = /^#[0-9a-f]{6}$/i

function ColorPicker({
  value,
  defaultValue = "#2dd4bf",
  onValueChange,
  presets = DEFAULT_PRESETS,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  presets?: string[]
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const current = (value ?? internal).toLowerCase()

  function select(next: string) {
    const normalized = next.toLowerCase()
    if (value === undefined) setInternal(normalized)
    onValueChange?.(normalized)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn(
              "min-h-11 gap-2.5 touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9",
              className,
            )}
            aria-label="Pick a color"
          />
        }
      >
        <span
          aria-hidden
          className="size-4 shrink-0 rounded-md shadow-[inset_0_0_0_1px_var(--border)]"
          style={{ background: current }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {current}
        </span>
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64">
        <div className="grid grid-cols-6 gap-2">
          {presets.map((preset) => {
            const active = preset.toLowerCase() === current
            return (
              <button
                key={preset}
                type="button"
                aria-label={`Preset ${preset}`}
                aria-pressed={active}
                onClick={() => select(preset)}
                className="flex size-8 touch-manipulation items-center justify-center rounded-lg outline-none transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:scale-110 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50"
                style={{ background: preset }}
              >
                {active ? (
                  <span className="s02-pop-in flex motion-reduce:animate-none">
                    <CheckIcon aria-hidden className="size-3.5 text-white drop-shadow" />
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2 pt-3">
          <label
            className="relative flex size-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg shadow-[inset_0_0_0_1px_var(--border)] transition-transform duration-150 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none active:scale-[0.98] focus-within:ring-3 focus-within:ring-ring/50 sm:size-9"
            style={{ background: current }}
            aria-label="Custom color"
          >
            <input
              type="color"
              value={HEX_PATTERN.test(current) ? current : "#2dd4bf"}
              onChange={(event) => select(event.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
          <Input
            value={current}
            onChange={(event) => {
              const next = event.target.value
              if (HEX_PATTERN.test(next)) select(next)
              else if (value === undefined) setInternal(next)
            }}
            aria-label="Hex color"
            className="font-dotmatrix uppercase"
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker }
