import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  MoonIcon as Moon,
  SunIcon as Sun,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { useTheme } from "../theme"
import { themeMenuVariants, type ThemeMenuVariantProps } from "./theme-menu.variants"
import type { ThemeMenuMode, ThemeMenuProps } from "./theme-menu.types"

const OPTIONS: { value: ThemeMenuMode; label: string; meta: string; Icon: PhosphorIcon }[] = [
  { value: "light", label: "Light", meta: "LT", Icon: Sun },
  { value: "dark", label: "Dark", meta: "DK", Icon: Moon },
]

/* useTheme throws outside a ThemeProvider; swallow that so the menu still
   works controlled/uncontrolled without a provider (fallback state). */
function useOptionalTheme() {
  try {
    return useTheme()
  } catch {
    return null
  }
}

/* Light/Dark theme dropdown wired to the theme context (`../theme`) when a
   ThemeProvider is present. Precedence: controlled `value`, then the
   context theme, then internal `defaultValue` state. */
function ThemeMenu({
  value,
  defaultValue = "dark",
  onValueChange,
  ariaLabel = "Open theme menu",
  align = "start",
  disabled = false,
  id,
  className,
  variant,
  size,
}: ThemeMenuProps & ThemeMenuVariantProps) {
  const ctx = useOptionalTheme()
  const [internal, setInternal] = React.useState<ThemeMenuMode>(defaultValue)
  const current: ThemeMenuMode = value ?? ctx?.theme ?? internal
  const CurrentIcon = current === "light" ? Sun : Moon
  const currentLabel = current === "light" ? "Light" : "Dark"

  function select(next: ThemeMenuMode) {
    if (next === current) return
    if (value === undefined) {
      if (ctx) ctx.setTheme(next)
      else setInternal(next)
    }
    onValueChange?.(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            data-slot="theme-menu"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            disabled={disabled}
            aria-label={ariaLabel}
            className={cn(themeMenuVariants({ variant, size }), "group focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <CurrentIcon size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="min-w-0 truncate">{currentLabel}</span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-aria-expanded:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-48 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-radio-item]]:active:bg-accent [&_[data-slot=dropdown-menu-radio-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">THEME</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current} onValueChange={(next) => select(next as ThemeMenuMode)}>
          {OPTIONS.map(({ value: optionValue, label, meta, Icon }) => (
            <DropdownMenuRadioItem key={optionValue} value={optionValue}>
              <Icon size={16} weight="light" aria-hidden className="shrink-0" />
              <span className="min-w-0 flex-1 truncate">{label}</span>
              <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                {meta}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ThemeMenu }
