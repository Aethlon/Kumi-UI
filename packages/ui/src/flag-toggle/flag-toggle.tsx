import * as React from "react"
import { FlagIcon as Flag } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Switch } from "../switch/switch"
import { flagToggleVariants, type FlagToggleVariantProps } from "./flag-toggle.variants"
import type { FlagToggleProps } from "./flag-toggle.types"

function FlagToggle({
  label,
  flagKey,
  description,
  environment,
  checked,
  defaultChecked = false,
  disabled,
  onCheckedChange,
  className,
  variant,
  size,
  ...props
}: FlagToggleProps & FlagToggleVariantProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const isOn = checked ?? internalChecked

  function handleChange(next: boolean) {
    if (checked === undefined) setInternalChecked(next)
    onCheckedChange?.(next)
  }

  return (
    <div
      data-slot="flag-toggle"
      data-state={isOn ? "on" : "off"}
      className={cn(flagToggleVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <Flag
          size={16}
          weight="light"
          aria-hidden
          className={cn(
            "mt-0.5 shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            isOn ? "text-rx-emerald" : "text-muted-foreground",
          )}
        />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-sm font-normal text-foreground">
            <span className="truncate">{label}</span>
            {environment ? (
              <Badge variant="outline" className="h-5 rounded-md px-1.5 py-0">
                <span className="font-dotmatrix text-[0.65rem] leading-none">{environment}</span>
              </Badge>
            ) : null}
          </p>
          {description ? (
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            {flagKey ? (
              <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{flagKey}</span>
            ) : null}
            <span
              aria-live="polite"
              className={cn(
                "font-dotmatrix text-[0.65rem] tabular-nums",
                isOn ? "text-rx-emerald" : "text-muted-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "mr-1 inline-block size-1.5 rounded-full align-middle transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isOn ? "bg-rx-emerald" : "bg-muted-foreground/50",
                )}
              />
              <span key={isOn ? "on" : "off"} className="s02-pop-in inline-block motion-reduce:animate-none">
                {isOn ? "ON" : "OFF"}
              </span>
            </span>
          </p>
        </div>
      </div>
      <Switch
        aria-label={label}
        checked={isOn}
        disabled={disabled}
        size={size === "sm" ? "sm" : "default"}
        onCheckedChange={handleChange}
        className="shrink-0"
      />
    </div>
  )
}

export { FlagToggle }
