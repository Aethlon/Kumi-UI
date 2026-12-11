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
import { themeSwitcherVariants, type ThemeSwitcherVariantProps } from "./theme-switcher.variants"
import type { ThemeMode, ThemeSwitcherProps } from "./theme-switcher.types"

const OPTIONS: { value: ThemeMode; label: string; Icon: PhosphorIcon }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
]

/* useTheme throws outside a ThemeProvider; swallow that so the switcher
   still works controlled/uncontrolled without a provider (fallback). */
function useOptionalTheme() {
  try {
    return useTheme()
  } catch {
    return null
  }
}

/* Light/Dark theme dropdown wired to the theme context (`../theme`)
   when a ThemeProvider is present. Precedence: controlled `value`,
   then the context theme, then internal `defaultValue` state.
   Only "light" | "dark" exist — there is no system option. */
function ThemeSwitcher({
  value,
  defaultValue = "dark",
  onValueChange,
  label = "Switch theme",
  disabled = false,
  variant,
  size,
  id,
  className,
}: ThemeSwitcherProps & ThemeSwitcherVariantProps) {
  const ctx = useOptionalTheme()
  const [internal, setInternal] = React.useState<ThemeMode>(defaultValue)
  const current: ThemeMode = value ?? ctx?.theme ?? internal

  function select(next: ThemeMode) {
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
            data-slot="theme-switcher"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : "default"}
            disabled={disabled}
            aria-label={label}
            className={cn(
              themeSwitcherVariants({ variant, size }),
              "max-w-full focus-visible:ring-3 focus-visible:ring-ring/50",
              className,
            )}
          />
        }
      >
        <span aria-hidden className="relative inline-flex size-4 shrink-0 items-center justify-center">
          <Sun
            size={16}
            weight="light"
            className={cn(
              "absolute transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              current === "light" ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
          />
          <Moon
            size={16}
            weight="light"
            className={cn(
              "absolute transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              current === "light" ? "scale-50 opacity-0" : "scale-100 opacity-100",
            )}
          />
        </span>
        <span key={current} className="s02-reveal min-w-0 truncate capitalize" style={{ animationDuration: "200ms" }}>
          {current}
        </span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-popup-open:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-44 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">
          THEME
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current} onValueChange={(next) => select(next as ThemeMode)}>
          {OPTIONS.map(({ value: optionValue, label: optionLabel, Icon }) => (
            <DropdownMenuRadioItem key={optionValue} value={optionValue}>
              <Icon size={16} weight="light" aria-hidden className="shrink-0" />
              <span className="flex-1">{optionLabel}</span>
              <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                {optionValue === "light" ? "LT" : "DK"}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ThemeSwitcher }
