import * as React from "react"

import { cn } from "@kumi/utils"

import { choiceCardVariants, type ChoiceCardVariantProps } from "./choice-card.variants"
import type { ChoiceCardProps } from "./choice-card.types"

function ChoiceCard({
  id, name, value, title, description, meta, icon, checked, defaultChecked = false,
  onCheckedChange, disabled, className, variant, size,
}: ChoiceCardProps & ChoiceCardVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const [internal, setInternal] = React.useState(defaultChecked)
  const isChecked = checked ?? internal
  return (
    <span data-slot="choice-card" data-selected={isChecked || undefined} className={cn("block w-full", className)}>
      <input
        id={inputId}
        type="radio"
        name={name}
        value={value}
        disabled={disabled}
        checked={isChecked}
        onChange={() => {
          if (disabled) return
          if (checked === undefined) setInternal(true)
          onCheckedChange?.(true, value)
        }}
        className="peer sr-only"
      />
      <label
        htmlFor={inputId}
        className={cn(
          choiceCardVariants({ variant, size, selected: isChecked }),
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span className="flex min-w-0 flex-1 items-start gap-3">
          <span
            aria-hidden
            className={cn(
              "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ease-[var(--ease-snappy)]",
              isChecked ? "border-brand" : "border-border",
            )}
          >
            <span
              className={cn(
                "size-2 rounded-full bg-brand transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isChecked ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            />
          </span>
          <span className="grid min-w-0 gap-0.5">
            <span className="text-sm font-normal text-foreground">{title}</span>
            {description ? (
              <span className="text-sm font-normal text-muted-foreground">{description}</span>
            ) : null}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {meta ? <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span> : null}
          {icon}
        </span>
      </label>
    </span>
  )
}

export { ChoiceCard }
