import * as React from "react"
import { ArrowUpRight } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { ChevronDownIcon } from "@kumi/icons"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { jumpNavVariants, type JumpNavVariantProps } from "./jump-nav.variants"
import type { JumpNavProps } from "./jump-nav.types"

function JumpNav({
  items,
  value,
  defaultValue,
  placeholder = "Jump to",
  align = "start",
  onJump,
  onValueChange,
  className,
  variant,
  size,
  ...props
}: JumpNavProps & JumpNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(defaultValue)
  const current = value ?? internal
  const selected = items.find((item) => item.id === current)

  return (
    <div data-slot="jump-nav" className={cn(jumpNavVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={selected ? `Jump to ${selected.label}` : placeholder}
          render={<Button variant="outline" size={size === "sm" ? "sm" : "default"} />}
        >
          <ArrowUpRight weight="light" aria-hidden="true" />
          <span className="max-w-44 truncate">{selected?.label ?? placeholder}</span>
          <ChevronDownIcon className="ml-auto text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-52">
          <DropdownMenuLabel>Jump to</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={current ?? ""}
            onValueChange={(id) => {
              const item = items.find((entry) => entry.id === id)
              if (!item) return
              setInternal(id)
              onValueChange?.(id, item)
              onJump?.(item)
            }}
          >
            {items.map((item) => (
              <DropdownMenuRadioItem key={item.id} value={item.id} disabled={item.disabled}>
                <span className="truncate">{item.label}</span>
                {item.href ? (
                  <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{item.href}</span>
                ) : item.shortcut ? (
                  <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{item.shortcut}</span>
                ) : null}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { JumpNav }
