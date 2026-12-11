import * as React from "react"
import {
  KanbanIcon as Kanban,
  PlainListIcon as List,
  LayoutGridIcon as SquaresFour,
  TableIcon as Table,
} from "@kumi/icons"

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
import { viewMenuVariants, type ViewMenuVariantProps } from "./view-menu.variants"
import type { ViewMenuOption, ViewMenuProps } from "./view-menu.types"

const DEFAULT_OPTIONS: ViewMenuOption[] = [
  { id: "list", label: "List", meta: "ROWS", icon: <List size={16} weight="light" aria-hidden /> },
  { id: "cards", label: "Cards", meta: "GRID", icon: <SquaresFour size={16} weight="light" aria-hidden /> },
  { id: "board", label: "Board", meta: "COLS", icon: <Kanban size={16} weight="light" aria-hidden /> },
  { id: "table", label: "Table", meta: "CELLS", icon: <Table size={16} weight="light" aria-hidden /> },
]

function ViewMenu({
  options,
  value,
  defaultValue,
  onValueChange,
  triggerLabel = "View",
  align = "start",
  disabled = false,
  id,
  className,
  variant,
  size,
}: ViewMenuProps & ViewMenuVariantProps) {
  const opts = options ?? DEFAULT_OPTIONS
  const [internal, setInternal] = React.useState(defaultValue ?? opts[0]?.id ?? "list")
  const current = value ?? internal
  const currentOption = opts.find((option) => option.id === current) ?? opts[0]

  function select(next: string) {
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
            data-slot="view-menu"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            disabled={disabled}
            aria-label={`View as ${currentOption?.label ?? current}`}
            className={cn(viewMenuVariants({ variant, size }), "focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        {currentOption?.icon}
        <span className="shrink-0">{triggerLabel}</span>
        <span className="min-w-0 truncate text-muted-foreground">{currentOption?.label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-52 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-radio-item]]:active:bg-accent [&_[data-slot=dropdown-menu-radio-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">LAYOUT</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current} onValueChange={(next) => select(String(next))}>
          {opts.map((option) => (
            <DropdownMenuRadioItem key={option.id} value={option.id}>
              {option.icon}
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

export { ViewMenu }
