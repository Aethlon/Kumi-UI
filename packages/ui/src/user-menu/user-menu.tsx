import * as React from "react"

import { cn } from "@kumi/utils"
import {
  ChevronDownIcon,
  SettingsIcon as Gear,
  KeyboardIcon as Keyboard,
  LogOutIcon as SignOut,
  UserIcon as User,
} from "@kumi/icons"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { userMenuVariants, type UserMenuVariantProps } from "./user-menu.variants"
import type { UserMenuItem, UserMenuProps } from "./user-menu.types"

const DEFAULT_ITEMS: UserMenuItem[] = [
  { id: "profile", label: "Profile", icon: <User weight="light" aria-hidden="true" /> },
  { id: "settings", label: "Settings", icon: <Gear weight="light" aria-hidden="true" /> },
  { id: "shortcuts", label: "Keyboard shortcuts", shortcut: "⌘K", icon: <Keyboard weight="light" aria-hidden="true" /> },
]

function initialsOf(user: UserMenuProps["user"]): string {
  if (user.initials) return user.initials
  return user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?"
}

function UserMenu({
  user,
  items,
  showSignOut = true,
  align = "end",
  open,
  onOpenChange,
  onSelect,
  onSignOut,
  className,
  variant,
  size,
  ...props
}: UserMenuProps & UserMenuVariantProps) {
  const menuItems = items ?? DEFAULT_ITEMS

  return (
    <div data-slot="user-menu" className={cn(userMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu open={open} onOpenChange={onOpenChange}>
        <DropdownMenuTrigger
          aria-label={`Account menu for ${user.name}`}
          render={<Button variant="ghost" className="h-auto min-h-11 gap-2 px-2 py-1.5 touch-manipulation sm:min-h-9" />}
        >
          <Avatar size="sm">
            {user.imageSrc ? <AvatarImage src={user.imageSrc} alt="" /> : null}
            <AvatarFallback>{initialsOf(user)}</AvatarFallback>
          </Avatar>
          <span className="hidden min-w-0 flex-col items-start sm:flex">
            <span className="max-w-36 truncate text-sm leading-tight font-normal text-foreground">{user.name}</span>
            <span className="max-w-36 truncate text-xs leading-tight font-normal text-muted-foreground">{user.email}</span>
          </span>
          <ChevronDownIcon className="text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-60 w-60 max-w-[calc(100vw-1.5rem)] pointer-coarse:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          <div className="flex flex-col gap-1 px-2 py-1.5">
            <span className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{user.name}</span>
              {user.role ? <Badge variant="secondary">{user.role}</Badge> : null}
            </span>
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">{user.email}</span>
          </div>
          <DropdownMenuSeparator />
          {menuItems.map((item) => (
            <DropdownMenuItem
              key={item.id}
              variant={item.destructive ? "destructive" : "default"}
              disabled={item.disabled}
              onClick={() => onSelect?.(item.id, item)}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
            </DropdownMenuItem>
          ))}
          {showSignOut ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => onSignOut?.()}>
                <SignOut weight="light" aria-hidden="true" />
                <span className="truncate">Sign out</span>
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { UserMenu }
