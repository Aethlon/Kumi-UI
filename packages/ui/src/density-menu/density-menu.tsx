import * as React from "react"
import { RowsIcon as Rows } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { densityMenuVariants, type DensityMenuVariantProps } from "./density-menu.variants"
import type { DensityMenuOption, DensityMenuProps, DensityMode } from "./density-menu.types"

const DEFAULT_OPTIONS: DensityMenuOption[] = [
  { id: "comfortable", label: "Comfortable", meta: "CMF" },
  { id: "compact", label: "Compact", meta: "CMP" },
  { id: "spacious", label: "Spacious", meta: "SPC" },
]

function DensityMenu({
  options,
  value,
  defaultValue = "comfortable",
  onValueChange,
  triggerLabel = "Density",
  align = "start",
  disabled = false,
  id,
  className,
  variant,
  size,
}: DensityMenuProps & DensityMenuVariantProps) {
  const opts = options ?? DEFAULT_OPTIONS
  const [internal, setInternal] = React.useState<DensityMode>(defaultValue)
  const current = value ?? internal
  const currentOption = opts.find((option) => option.id === current) ?? opts[0]

  function select(next: DensityMode) {
    const option = opts.find((item) => item.id === next)
    if (!option) return
    if (value === undefined) setInternal(option.id)
    onValueChange?.(option.id, option)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            data-slot="density-menu"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            disabled={disabled}
            aria-label={`Density ${currentOption?.label ?? current}`}
            className={cn(densityMenuVariants({ variant, size }), "focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <Rows size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="shrink-0">{triggerLabel}</span>
        <span className="min-w-0 truncate text-muted-foreground">{currentOption?.label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-52 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-radio-item]]:active:bg-accent [&_[data-slot=dropdown-menu-radio-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">ROW DENSITY</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current} onValueChange={(next) => select(next as DensityMode)}>
          {opts.map((option) => (
            <DropdownMenuRadioItem key={option.id} value={option.id}>
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              {option.meta ? (
                <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                  {option.meta}
                </span>
              ) : null}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { DensityMenu }
