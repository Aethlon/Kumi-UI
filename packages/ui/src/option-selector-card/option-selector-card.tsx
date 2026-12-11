import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface OptionChoice {
  value: string
  title: string
  description?: string
  icon?: React.ReactNode
}

function OptionSelectorCard({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
}: {
  options: OptionChoice[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "")
  const current = value ?? internal

  function select(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      role="radiogroup"
      aria-label="Options"
      data-slot="option-selector-card"
      className={cn("flex w-full max-w-md flex-col gap-2", className)}
    >
      {options.map((option) => {
        const active = option.value === current
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => select(option.value)}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-xl p-3.5 text-left outline-none transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:active:scale-100",
              active
                ? "bg-brand/10 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--brand)_45%,transparent)]"
                : "bg-muted/40 hover:bg-muted/70",
            )}
          >
            {option.icon ? (
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-foreground shadow-[var(--shadow-surface)] [&_svg]:size-4">
                {option.icon}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-normal text-foreground">
                {option.title}
              </span>
              {option.description ? (
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {option.description}
                </span>
              ) : null}
            </span>
            <span
              aria-hidden
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                active ? "bg-brand text-brand-foreground" : "bg-muted text-transparent",
              )}
            >
              <CheckIcon className="size-3" />
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { OptionSelectorCard }
export type { OptionChoice }
