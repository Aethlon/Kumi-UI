import { cn } from "@kumi/utils"
import { ChevronDownIcon } from "@kumi/icons"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { menuPanelVariants, type MenuPanelVariantProps } from "./menu-panel.variants"
import type { MenuPanelGroup, MenuPanelProps } from "./menu-panel.types"

const DEFAULT_GROUPS: MenuPanelGroup[] = [
  { id: "file", label: "File", items: [
    { id: "new", label: "New relay", shortcut: "Ctrl N" },
    { id: "open", label: "Open console", shortcut: "Ctrl O" },
  ]},
  { id: "edit", label: "Edit", items: [
    { id: "undo", label: "Undo", shortcut: "Ctrl Z" },
    { id: "redo", label: "Redo", shortcut: "Ctrl Y", disabled: true },
  ]},
  { id: "danger", items: [
    { id: "delete", label: "Delete relay", destructive: true },
  ]},
]

function MenuPanel({
  triggerLabel = "Menu",
  groups,
  align = "start",
  side = "bottom",
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: MenuPanelProps & MenuPanelVariantProps) {
  const list = groups ?? DEFAULT_GROUPS
  return (
    <div data-slot="menu-panel" className={cn(menuPanelVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" className="max-sm:min-h-11" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} />}>
          <span className="max-w-36 truncate">{triggerLabel}</span>
          <ChevronDownIcon aria-hidden="true" className="text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} side={side} className="w-64 max-w-[calc(100vw-1.5rem)] overscroll-contain rounded-2xl border border-border/35 bg-popover p-1.5 shadow-[var(--shadow-card)]">
          {list.map((group, gi) => (
            <div key={group.id}>
              {gi > 0 ? <DropdownMenuSeparator /> : null}
              <DropdownMenuGroup>
                {group.label ? <DropdownMenuLabel>{group.label}</DropdownMenuLabel> : null}
                {group.items.map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    variant={item.destructive ? "destructive" : "default"}
                    disabled={item.disabled}
                    className="max-sm:min-h-11"
                    onClick={() => onSelect?.(item.id, item)}
                  >
                    {item.icon}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{item.label}</span>
                      {item.description ? <span className="block truncate text-xs text-muted-foreground">{item.description}</span> : null}
                    </span>
                    {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { MenuPanel }
