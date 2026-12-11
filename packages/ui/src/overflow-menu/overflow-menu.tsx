import { MoreHorizontalIcon as DotsThree } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { overflowMenuVariants, type OverflowMenuVariantProps } from "./overflow-menu.variants"
import type { OverflowMenuItem, OverflowMenuProps } from "./overflow-menu.types"

const DEFAULT_ITEMS: OverflowMenuItem[] = [
  { id: "rename", label: "Rename" },
  { id: "duplicate", label: "Duplicate" },
  { id: "share", label: "Share" },
  { id: "delete", label: "Delete", destructive: true },
]

function OverflowMenu({
  items,
  ariaLabel = "More actions",
  align = "end",
  side = "bottom",
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: OverflowMenuProps & OverflowMenuVariantProps) {
  const list = items ?? DEFAULT_ITEMS
  const primary = list.filter((i) => !i.destructive)
  const destructive = list.filter((i) => i.destructive)
  const buttonSize = size === "sm" ? "icon-sm" : size === "lg" ? "icon-lg" : "icon"

  function renderItem(item: OverflowMenuItem) {
    return (
      <DropdownMenuItem
        key={item.id}
        variant={item.destructive ? "destructive" : "default"}
        disabled={item.disabled}
        onClick={() => onSelect?.(item.id, item)}
      >
        {item.icon}
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
      </DropdownMenuItem>
    )
  }

  return (
    <div data-slot="overflow-menu" className={cn(overflowMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size={buttonSize} aria-label={ariaLabel} />}>
          <DotsThree weight="light" aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} side={side} className="w-52 max-w-[calc(100vw-1.5rem)] overscroll-contain rounded-2xl border border-border/35 bg-popover p-1.5 shadow-[var(--shadow-card)] [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          {primary.map(renderItem)}
          {destructive.length ? (
            <>
              <DropdownMenuSeparator />
              {destructive.map(renderItem)}
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { OverflowMenu }
