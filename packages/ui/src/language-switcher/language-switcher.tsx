import * as React from "react"
import { ChevronDownIcon as CaretDown, GlobeIcon as Globe } from "@kumi/icons"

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
import {
  languageSwitcherVariants,
  type LanguageSwitcherVariantProps,
} from "./language-switcher.variants"
import type { LanguageOption, LanguageSwitcherProps } from "./language-switcher.types"

const DEFAULT_LANGUAGES: LanguageOption[] = [
  { id: "en", code: "EN", label: "English" },
  { id: "es", code: "ES", label: "Español" },
  { id: "de", code: "DE", label: "Deutsch" },
  { id: "fr", code: "FR", label: "Français" },
  { id: "pt", code: "PT", label: "Português" },
  { id: "ja", code: "JA", label: "日本語" },
]

/* Language dropdown: trigger shows a globe, the active language name
   and its dotmatrix code; the menu is a radio group with a check on
   the active language. Controlled via `value`/`onValueChange` or
   uncontrolled via `defaultValue`. */
function LanguageSwitcher({
  languages = DEFAULT_LANGUAGES,
  value,
  defaultValue,
  onValueChange,
  label = "Switch language",
  disabled = false,
  variant,
  size,
  id,
  className,
}: LanguageSwitcherProps & LanguageSwitcherVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? languages[0]?.id)
  const [open, setOpen] = React.useState(false)
  const currentId = value ?? internal
  const current = languages.find((lang) => lang.id === currentId) ?? languages[0]

  function select(nextId: string) {
    const next = languages.find((lang) => lang.id === nextId)
    if (!next || next.id === current?.id) return
    if (value === undefined) setInternal(next.id)
    onValueChange?.(next.id, next)
  }

  if (!current) return null

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            data-slot="language-switcher"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : "default"}
            disabled={disabled}
            aria-label={label}
            className={cn(
              languageSwitcherVariants({ variant, size }),
              "max-w-full focus-visible:ring-3 focus-visible:ring-ring/50",
              className,
            )}
          />
        }
      >
        <Globe size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="min-w-0 truncate">{current.label}</span>
        <span
          aria-hidden
          className="shrink-0 font-dotmatrix text-xs text-muted-foreground"
        >
          {current.code}
        </span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className={cn(
            "shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">
          LANGUAGE
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={current.id}
          onValueChange={(next) => select(String(next))}
        >
          {languages.map((lang) => (
            <DropdownMenuRadioItem key={lang.id} value={lang.id} className="min-h-11 sm:min-h-9">
              <span className="min-w-0 flex-1 truncate">{lang.label}</span>
              <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                {lang.code}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { LanguageSwitcher }
