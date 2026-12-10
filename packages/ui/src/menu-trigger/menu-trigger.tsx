import { cn } from "@kumi/utils"
import { ChevronDownIcon } from "@kumi/icons"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { menuTriggerVariants, type MenuTriggerVariantProps } from "./menu-trigger.variants"
import type { MenuTriggerProps } from "./menu-trigger.types"

const BUTTON_VARIANT = { outline: "outline", ghost: "ghost", secondary: "secondary", quiet: "ghost" } as const
const BUTTON_SIZE = { sm: "sm", md: "default", lg: "lg" } as const

function MenuTrigger({
  items,
  label,
  icon,
  menuLabel,
  align = "end",
  side = "bottom",
  chevron = true,
  disabled = false,
  onSelect,
  className,
  variant = "outline",
  size = "md",
  ...props
}: MenuTriggerProps & MenuTriggerVariantProps) {
  return (
    <div data-slot="menu-trigger" className={cn(menuTriggerVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={label}
          disabled={disabled}
          render={<Button variant={BUTTON_VARIANT[variant ?? "outline"]} size={BUTTON_SIZE[size ?? "md"]} />}
        >
          {icon}
          <span className="max-w-44 truncate">{label}</span>
          {chevron ? <ChevronDownIcon className="ml-auto text-muted-foreground" /> : null}
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} side={side} className="min-w-48">
          {menuLabel ? <DropdownMenuLabel>{menuLabel}</DropdownMenuLabel> : null}
          {items.map((item) => (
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
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { MenuTrigger }
