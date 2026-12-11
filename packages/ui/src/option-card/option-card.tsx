import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { optionCardVariants, type OptionCardVariantProps } from "./option-card.variants"
import type { OptionCardProps } from "./option-card.types"

function OptionCard({
  id, value, title, description, meta, icon, selected, defaultSelected = false,
  onSelectedChange, disabled, className, variant, size,
}: OptionCardProps & OptionCardVariantProps) {
  const [internal, setInternal] = React.useState(defaultSelected)
  const isSelected = selected ?? internal
  return (
    <Button
      id={id}
      type="button"
      variant="ghost"
      data-slot="option-card"
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={() => {
        const next = !isSelected
        if (selected === undefined) setInternal(next)
        onSelectedChange?.(next, value)
      }}
      className={cn(optionCardVariants({ variant, size, selected: isSelected }), className)}
    >
      {icon ? (
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            isSelected ? "bg-brand/10 text-brand" : "bg-muted text-foreground",
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-0.5 text-left">
        <span className="text-sm font-normal text-foreground">{title}</span>
        {description ? (
          <span className="text-sm font-normal text-muted-foreground">{description}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        {meta ? <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span> : null}
        <span className="sr-only">{isSelected ? "Selected" : "Not selected"}</span>
        {isSelected ? (
          <span key="selected" className="s02-check-pop flex" style={{ animationDuration: "200ms" }}>
            <CheckIcon className="text-brand" aria-hidden="true" />
          </span>
        ) : null}
      </span>
    </Button>
  )
}

export { OptionCard }
