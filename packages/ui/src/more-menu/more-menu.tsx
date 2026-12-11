import {
  ArchiveIcon as Archive,
  MoreHorizontalIcon as DotsThree,
  DownloadSimpleIcon as DownloadSimple,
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { moreMenuVariants, type MoreMenuVariantProps } from "./more-menu.variants"
import type { MoreMenuItem, MoreMenuProps } from "./more-menu.types"

const DEFAULT_ITEMS: MoreMenuItem[] = [
  { id: "rename", label: "Rename", icon: <PencilSimple size={16} weight="light" aria-hidden />, shortcut: "F2" },
  { id: "share", label: "Share", icon: <ShareNetwork size={16} weight="light" aria-hidden /> },
  { id: "download", label: "Download", icon: <DownloadSimple size={16} weight="light" aria-hidden /> },
  { id: "archive", label: "Archive", icon: <Archive size={16} weight="light" aria-hidden /> },
  { id: "remove", label: "Remove", icon: <Trash size={16} weight="light" aria-hidden />, destructive: true },
]

function MoreMenu({
  items,
  triggerLabel = "More",
  ariaLabel = "Open more menu",
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: MoreMenuProps & MoreMenuVariantProps) {
  const all = items ?? DEFAULT_ITEMS
  const regular = all.filter((item) => !item.destructive)
  const destructive = all.filter((item) => item.destructive)
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"
  const buttonVariant = variant === "quiet" ? "ghost" : variant === "panel" ? "secondary" : "outline"

  return (
    <div data-slot="more-menu" className={cn(moreMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant={buttonVariant} size={buttonSize} />} aria-label={ariaLabel}>
          <DotsThree size={16} weight="light" aria-hidden />
          <span className="max-w-32 truncate">{triggerLabel}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-48 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">MORE ACTIONS</DropdownMenuLabel>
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

export { MoreMenu }
