import * as React from "react"
import {
  ArrowDownIcon as ArrowDown,
  ArrowUpIcon as ArrowUp,
  ArrowsDownUpIcon as ArrowsDownUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { sortMenuVariants, type SortMenuVariantProps } from "./sort-menu.variants"
import type { SortDirection, SortMenuOption, SortMenuProps } from "./sort-menu.types"

const DEFAULT_OPTIONS: SortMenuOption[] = [
  { id: "name", label: "Name", meta: "A-Z" },
  { id: "updated", label: "Last updated", meta: "TIME" },
  { id: "size", label: "Size", meta: "MB" },
  { id: "priority", label: "Priority", meta: "P0-P3" },
]

function SortMenu({
  options,
  value,
  defaultValue,
  onValueChange,
  direction,
  defaultDirection = "asc",
  onDirectionChange,
  triggerLabel = "Sort",
  align = "start",
  disabled = false,
  id,
  className,
  variant,
  size,
}: SortMenuProps & SortMenuVariantProps) {
  const opts = options ?? DEFAULT_OPTIONS
  const [internal, setInternal] = React.useState(defaultValue ?? opts[0]?.id ?? "name")
  const [internalDir, setInternalDir] = React.useState<SortDirection>(defaultDirection)
  const current = value ?? internal
  const currentDir = direction ?? internalDir
  const currentOption = opts.find((option) => option.id === current) ?? opts[0]

  function select(next: string) {
    const option = opts.find((item) => item.id === next)
    if (!option) return
    if (value === undefined) setInternal(option.id)
    onValueChange?.(option.id, option)
  }

  function selectDir(next: string) {
    if (next !== "asc" && next !== "desc") return
    if (direction === undefined) setInternalDir(next)
    onDirectionChange?.(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            data-slot="sort-menu"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            disabled={disabled}
            aria-label={`Sort by ${currentOption?.label ?? current}, ${currentDir === "asc" ? "ascending" : "descending"}`}
            className={cn(sortMenuVariants({ variant, size }), "focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <ArrowsDownUp size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="shrink-0">{triggerLabel}</span>
        <span className="min-w-0 truncate text-muted-foreground">{currentOption?.label}</span>
        {currentDir === "asc" ? (
          <ArrowUp size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        ) : (
          <ArrowDown size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-56 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-radio-item]]:active:bg-accent [&_[data-slot=dropdown-menu-radio-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">SORT BY</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current} onValueChange={(next) => select(String(next))}>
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
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">DIRECTION</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={currentDir} onValueChange={(next) => selectDir(String(next))}>
          <DropdownMenuRadioItem value="asc">
            <ArrowUp size={16} weight="light" aria-hidden className="shrink-0" />
            <span className="flex-1">Ascending</span>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="desc">
            <ArrowDown size={16} weight="light" aria-hidden className="shrink-0" />
            <span className="flex-1">Descending</span>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { SortMenu }
