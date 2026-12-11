import {
  ArchiveIcon as Archive,
  DotsThreeVerticalIcon as DotsThreeVertical,
  PencilSimpleIcon as PencilSimple,
  ShareNetworkIcon as ShareNetwork,
  TrashIcon as Trash,
} from "@kumi/icons"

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
import { kebabMenuVariants, type KebabMenuVariantProps } from "./kebab-menu.variants"
import type { KebabMenuItem, KebabMenuProps } from "./kebab-menu.types"

const DEFAULT_ITEMS: KebabMenuItem[] = [
  { id: "edit", label: "Edit", icon: <PencilSimple size={16} weight="light" aria-hidden /> },
  { id: "share", label: "Share", icon: <ShareNetwork size={16} weight="light" aria-hidden /> },
  { id: "archive", label: "Archive", icon: <Archive size={16} weight="light" aria-hidden /> },
  { id: "delete", label: "Delete", icon: <Trash size={16} weight="light" aria-hidden />, destructive: true },
]

function KebabMenu({
  items,
  ariaLabel = "Open item menu",
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: KebabMenuProps & KebabMenuVariantProps) {
  const all = items ?? DEFAULT_ITEMS
  const regular = all.filter((item) => !item.destructive)
  const destructive = all.filter((item) => item.destructive)
  const buttonSize = size === "sm" ? "icon-sm" : size === "lg" ? "icon-lg" : "icon"
  const buttonVariant = variant === "quiet" ? "ghost" : variant === "panel" ? "secondary" : "outline"

  return (
    <div data-slot="kebab-menu" className={cn(kebabMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant={buttonVariant} size={buttonSize} />} aria-label={ariaLabel}>
          <DotsThreeVertical size={16} weight="light" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-48 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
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
                </DropdownMenuItem>
              ))}
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { KebabMenu }
