import {
  ArchiveIcon as Archive,
  CopySimpleIcon as CopySimple,
  MoreHorizontalIcon as DotsThree,
  PencilSimpleIcon as PencilSimple,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { actionMenuVariants, type ActionMenuVariantProps } from "./action-menu.variants"
import type { ActionMenuItem, ActionMenuProps } from "./action-menu.types"

const DEFAULT_ITEMS: ActionMenuItem[] = [
  { id: "edit", label: "Edit", icon: <PencilSimple size={16} weight="light" aria-hidden /> },
  { id: "duplicate", label: "Duplicate", icon: <CopySimple size={16} weight="light" aria-hidden />, shortcut: "Ctrl+D" },
  { id: "archive", label: "Archive", icon: <Archive size={16} weight="light" aria-hidden /> },
  { id: "delete", label: "Delete", icon: <Trash size={16} weight="light" aria-hidden />, destructive: true },
]

function ActionMenu({
  items,
  triggerLabel = "Actions",
  ariaLabel = "Open actions menu",
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: ActionMenuProps & ActionMenuVariantProps) {
  const all = items ?? DEFAULT_ITEMS
  const regular = all.filter((item) => !item.destructive)
  const destructive = all.filter((item) => item.destructive)
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"
  const buttonVariant = variant === "quiet" ? "ghost" : variant === "panel" ? "secondary" : "outline"

  return (
    <div data-slot="action-menu" className={cn(actionMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant={buttonVariant} size={buttonSize} />} aria-label={ariaLabel}>
          <DotsThree size={16} weight="light" aria-hidden />
          <span className="max-w-32 truncate">{triggerLabel}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-48 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">ROW ACTIONS</DropdownMenuLabel>
          {regular.map((item) => (
            <DropdownMenuItem key={item.id} disabled={item.disabled} onClick={() => onSelect?.(item.id, item)}>
              {item.icon}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
            </DropdownMenuItem>
          ))}
          {destructive.length > 0 ? (
            <>
              <DropdownMenuSeparator />
              {destructive.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  variant="destructive"
                  disabled={item.disabled}
                  onClick={() => onSelect?.(item.id, item)}
                >
                  {item.icon}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
                </DropdownMenuItem>
              ))}
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ActionMenu }
