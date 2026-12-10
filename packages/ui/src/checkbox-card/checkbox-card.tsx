import * as React from "react"

import { cn } from "@kumi/utils"

import { Checkbox } from "../checkbox/checkbox"
import { checkboxCardVariants, type CheckboxCardVariantProps } from "./checkbox-card.variants"
import type { CheckboxCardProps } from "./checkbox-card.types"

function CheckboxCard({
  id, title, description, meta, icon, checked, defaultChecked = false,
  onCheckedChange, disabled, className, variant, size,
}: CheckboxCardProps & CheckboxCardVariantProps) {
  const [internal, setInternal] = React.useState(defaultChecked)
  const isChecked = checked ?? internal

  function update(next: boolean) {
    if (disabled) return
    if (checked === undefined) setInternal(next)
    onCheckedChange?.(next)
  }

  return (
    <div
      data-slot="checkbox-card"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-slot=checkbox]")) return
        update(!isChecked)
      }}
      className={cn(
        checkboxCardVariants({ variant, size, selected: isChecked }),
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <span className="mt-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          id={id}
          aria-label={title}
          checked={isChecked}
          disabled={disabled}
          onCheckedChange={(next) => update(next === true)}
        />
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="text-sm font-normal text-foreground">{title}</span>
        {description ? (
          <span className="text-sm font-normal text-muted-foreground">{description}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {meta ? <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span> : null}
        {icon}
      </span>
    </div>
  )
}

export { CheckboxCard }
