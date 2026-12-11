import * as React from "react"

import { cn } from "@kumi/utils"

import { Switch } from "../switch/switch"
import { toggleCardVariants, type ToggleCardVariantProps } from "./toggle-card.variants"
import type { ToggleCardProps } from "./toggle-card.types"

function ToggleCard({
  id, title, description, meta, icon, checked, defaultChecked = false,
  onCheckedChange, disabled, className, variant, size,
}: ToggleCardProps & ToggleCardVariantProps) {
  const reactId = React.useId()
  const switchId = id ?? reactId
  const [internal, setInternal] = React.useState(defaultChecked)
  const isChecked = checked ?? internal

  function update(next: boolean) {
    if (disabled) return
    if (checked === undefined) setInternal(next)
    onCheckedChange?.(next)
  }

  return (
    <div
      data-slot="toggle-card"
      data-checked={isChecked || undefined}
      data-disabled={disabled || undefined}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-slot=switch]")) return
        update(!isChecked)
      }}
      className={cn(
        toggleCardVariants({ variant, size, selected: isChecked }),
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <span className="flex min-w-0 flex-1 items-start gap-3">
        {icon}
        <span className="grid min-w-0 gap-0.5">
          <label htmlFor={switchId} className="cursor-pointer text-sm font-normal text-foreground">
            {title}
          </label>
          {description ? (
            <span className="text-sm font-normal text-muted-foreground">{description}</span>
          ) : null}
          {meta ? <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span> : null}
          <span
            data-slot="toggle-card-state"
            className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground"
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isChecked ? "bg-rx-emerald" : "bg-muted-foreground/40",
              )}
            />
            {isChecked ? "On" : "Off"}
          </span>
        </span>
      </span>
      <span className="shrink-0 pt-0.5" onClick={(e) => e.stopPropagation()}>
        <Switch
          id={switchId}
          aria-label={title}
          checked={isChecked}
          disabled={disabled}
          onCheckedChange={(next) => update(next === true)}
        />
      </span>
    </div>
  )
}

export { ToggleCard }
