import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

interface SegmentedOption {
  value: string
  label: string
  icon?: React.ReactNode
}

function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  size = "default",
}: {
  options: SegmentedOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
  size?: "sm" | "default"
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "")
  const [focused, setFocused] = React.useState(false)
  const current = value ?? internal
  const indicatorId = React.useId()
  const reduceMotion = useReducedMotion()

  function select(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      role="group"
      aria-label="Segmented control"
      data-slot="segmented-control"
      data-value={current}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={cn(
        "inline-flex w-fit items-center gap-0.5 rounded-full bg-muted p-1",
        focused && "ring-2 ring-ring/50",
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === current
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => select(option.value)}
            className={cn(
              "relative inline-flex touch-manipulation items-center justify-center gap-1.5 rounded-full outline-none transition-[color,background-color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none select-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50",
              size === "sm"
                ? "min-h-11 px-2.5 py-1 text-xs sm:min-h-9"
                : "min-h-11 px-3.5 py-1.5 text-sm sm:min-h-9",
              active
                ? "font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-card/60 hover:text-foreground",
              "[&_svg]:size-4 [&_svg]:shrink-0",
            )}
          >
            {active ? (
              reduceMotion ? (
                <span className="absolute inset-0 rounded-full bg-card shadow-[var(--shadow-surface)]" />
              ) : (
                <motion.span
                  layoutId={indicatorId}
                  transition={easeSnappy}
                  className="absolute inset-0 rounded-full bg-card shadow-[var(--shadow-surface)]"
                />
              )
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {option.icon}
              {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { SegmentedControl }
export type { SegmentedOption }
