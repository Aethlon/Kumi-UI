import * as React from "react"

import { cn } from "@kumi/utils"
import { ChevronDownIcon } from "@kumi/icons"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { jumpToVariants, type JumpToVariantProps } from "./jump-to.variants"
import type { JumpToProps } from "./jump-to.types"

function JumpTo({
  items,
  label = "Jump to",
  description,
  value,
  defaultValue,
  placeholder = "Select destination",
  align = "start",
  disabled = false,
  onJump,
  onValueChange,
  className,
  variant,
  size,
  id,
  ...props
}: JumpToProps & JumpToVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(defaultValue)
  const [open, setOpen] = React.useState(false)
  const current = value ?? internal
  const selected = items.find((item) => item.id === current)

  return (
    <div data-slot="jump-to" id={id} className={cn(jumpToVariants({ variant, size }), className)} {...props}>
      <span className="text-sm font-normal text-foreground">{label}</span>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          aria-label={label}
          disabled={disabled}
          render={<Button variant="outline" size={size === "sm" ? "sm" : "default"} className="w-full justify-between sm:w-64" />}
        >
          <span className={cn("truncate", !selected && "text-muted-foreground")}>{selected?.label ?? placeholder}</span>
          <ChevronDownIcon
            className={cn(
              "ml-auto text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-56 w-(--anchor-width) max-w-[calc(100vw-2rem)]">
          <DropdownMenuRadioGroup
            value={current ?? ""}
            onValueChange={(next) => {
              const item = items.find((entry) => entry.id === next)
              if (!item) return
              setInternal(next)
              onValueChange?.(next, item)
              onJump?.(item)
            }}
          >
            {items.map((item) => (
              <DropdownMenuRadioItem key={item.id} value={item.id} disabled={item.disabled} className="min-h-11 sm:min-h-9">
                <span className="truncate">{item.label}</span>
                {item.href ? (
                  <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{item.href}</span>
                ) : null}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {description ? <p className="text-xs font-normal text-muted-foreground">{description}</p> : null}
    </div>
  )
}

export { JumpTo }
