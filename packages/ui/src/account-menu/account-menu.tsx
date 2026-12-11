
import { cn } from "@kumi/utils"
import {
  ChevronDownIcon,
  BellIcon as Bell,
  CreditCardIcon as CreditCard,
  SettingsIcon as Gear,
  LifebuoyIcon as Lifebuoy,
  PaletteIcon as Palette,
  LogOutIcon as SignOut,
} from "@kumi/icons"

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
import { accountMenuVariants, type AccountMenuVariantProps } from "./account-menu.variants"
import type { AccountMenuItem, AccountMenuProps } from "./account-menu.types"

const DEFAULT_ITEMS: AccountMenuItem[] = [
  { id: "settings", label: "Settings", icon: <Gear weight="light" aria-hidden="true" /> },
  { id: "billing", label: "Billing", icon: <CreditCard weight="light" aria-hidden="true" /> },
  { id: "notifications", label: "Notifications", icon: <Bell weight="light" aria-hidden="true" /> },
  { id: "appearance", label: "Appearance", icon: <Palette weight="light" aria-hidden="true" /> },
]

function AccountMenu({
  items,
  label = "Account",
  align = "end",
  onSelect,
  onSignOut,
  className,
  variant,
  size,
  ...props
}: AccountMenuProps & AccountMenuVariantProps) {
  const menuItems = items ?? DEFAULT_ITEMS

  return (
    <div data-slot="account-menu" className={cn(accountMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Open account settings menu"
          render={<Button variant="secondary" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} />}
        >
          <Gear weight="light" aria-hidden="true" />
          <span className="max-w-36 truncate">{label}</span>
          <ChevronDownIcon
            aria-hidden="true"
            className="ml-auto text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none group-data-popup-open/button:rotate-180"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-52 max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain">
          <DropdownMenuLabel>Account settings</DropdownMenuLabel>
          {menuItems.map((item) => (
            <DropdownMenuItem
              key={item.id}
              variant={item.destructive ? "destructive" : "default"}
              disabled={item.disabled}
              className="pointer-coarse:min-h-11"
              onClick={() => onSelect?.(item.id, item)}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="pointer-coarse:min-h-11"
            onClick={() => onSelect?.("help", { id: "help", label: "Help and support" })}
          >
            <Lifebuoy weight="light" aria-hidden="true" />
            <span className="truncate">Help and support</span>
            <DropdownMenuShortcut>F1</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            className="pointer-coarse:min-h-11"
            onClick={() => onSignOut?.()}
          >
            <SignOut weight="light" aria-hidden="true" />
            <span className="truncate">Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { AccountMenu }
