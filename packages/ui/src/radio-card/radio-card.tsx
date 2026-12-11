import * as React from "react"

import { cn } from "@kumi/utils"

import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import { radioCardVariants, type RadioCardVariantProps } from "./radio-card.variants"
import type { RadioCardProps } from "./radio-card.types"

function RadioCard({
  id, value, title, description, meta, icon, checked, defaultChecked = false,
  onCheckedChange, disabled, className, variant, size,
}: RadioCardProps & RadioCardVariantProps) {
  const [internal, setInternal] = React.useState(defaultChecked)
  const isChecked = checked ?? internal

  function select() {
    if (disabled || isChecked) return
    if (checked === undefined) setInternal(true)
    onCheckedChange?.(true, value)
  }

  return (
    <div
      data-slot="radio-card"
      data-checked={isChecked || undefined}
      data-disabled={disabled || undefined}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-slot=radio-group-item]")) return
        select()
      }}
      className={cn(
        radioCardVariants({ variant, size, selected: isChecked }),
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <RadioGroup
        value={isChecked ? value : ""}
        disabled={disabled}
        onValueChange={select}
        className="contents"
      >
        <RadioGroupItem
          id={id}
          value={value}
          disabled={disabled}
          aria-label={title}
          className="mt-0.5 shrink-0"
        />
      </RadioGroup>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="text-sm font-normal text-foreground">{title}</span>
        {description ? (
          <span className="text-sm font-normal text-muted-foreground">{description}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span
          aria-hidden={!isChecked || undefined}
          className={cn(
            "font-dotmatrix text-xs text-brand transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            isChecked ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
          )}
        >
          Selected
        </span>
        {meta ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span>
        ) : null}
        {icon}
      </span>
    </div>
  )
}

export { RadioCard }
