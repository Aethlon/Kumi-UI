"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { TranslateIcon } from "@phosphor-icons/react"
import { Label } from "../label/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"


const languageSelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type LanguageSelectVariantProps = VariantProps<typeof languageSelectVariants>

export interface LanguageOption {
  /** ISO 639-1 language code, e.g. "en". */
  value: string
  label: string
  group?: string
  disabled?: boolean
}

export const DEFAULT_LANGUAGE_OPTIONS: LanguageOption[] = [
  { value: "en", label: "English", group: "Europe" },
  { value: "es", label: "Español", group: "Europe" },
  { value: "fr", label: "Français", group: "Europe" },
  { value: "de", label: "Deutsch", group: "Europe" },
  { value: "it", label: "Italiano", group: "Europe" },
  { value: "pt", label: "Português", group: "Europe" },
  { value: "nl", label: "Nederlands", group: "Europe" },
  { value: "sv", label: "Svenska", group: "Europe" },
  { value: "no", label: "Norsk", group: "Europe" },
  { value: "da", label: "Dansk", group: "Europe" },
  { value: "fi", label: "Suomi", group: "Europe" },
  { value: "pl", label: "Polski", group: "Europe" },
  { value: "tr", label: "Türkçe", group: "Europe" },
  { value: "ru", label: "Русский", group: "Europe" },
  { value: "uk", label: "Українська", group: "Europe" },
  { value: "ar", label: "العربية", group: "Middle East & Africa" },
  { value: "he", label: "עברית", group: "Middle East & Africa" },
  { value: "ur", label: "اردو", group: "Middle East & Africa" },
  { value: "hi", label: "हिन्दी", group: "Asia" },
  { value: "bn", label: "বাংলা", group: "Asia" },
  { value: "ja", label: "日本語", group: "Asia" },
  { value: "ko", label: "한국어", group: "Asia" },
  { value: "zh", label: "中文", group: "Asia" },
  { value: "th", label: "ไทย", group: "Asia" },
  { value: "vi", label: "Tiếng Việt", group: "Asia" },
  { value: "id", label: "Bahasa Indonesia", group: "Asia" },
]


export interface LanguageSelectProps extends VariantProps<typeof languageSelectVariants> {
  options?: LanguageOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  /** Show the dotmatrix readout under the trigger. */
  showReadout?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  name?: string
}

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)]"

function LanguageSelect({
  options = DEFAULT_LANGUAGE_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select a language",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: LanguageSelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `language-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: LanguageOption[] }> = []
    const byLabel = new Map<string, { label: string; items: LanguageOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Languages"
      let group = byLabel.get(groupLabel)
      if (!group) {
        group = { label: groupLabel, items: [] }
        byLabel.set(groupLabel, group)
        ordered.push(group)
      }
      group.items.push(option)
    }
    return ordered
  }, [options])

  return (
    <div
      data-slot="language-select"
      data-disabled={disabled || undefined}
      className={cn(languageSelectVariants({ size }), className)}
    >
      {label ? (
        <Label htmlFor={triggerId} className="font-normal normal-case tracking-normal">
          {label}
        </Label>
      ) : null}
      <Select value={selected} disabled={disabled} onValueChange={handleValueChange} name={name}>
        <SelectTrigger
          id={triggerId}
          size={size === "sm" ? "sm" : "default"}
          className="w-full min-w-0"
          aria-label={ariaLabel ?? label ?? "Language@"}
        >
          <TranslateIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{option.label}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{option.value.toUpperCase()}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout && selectedOption ? (
        <p data-slot="language-select-readout" className="font-dotmatrix text-xs text-muted-foreground">
          {selectedOption.value.toUpperCase()} / {selectedOption.label.toUpperCase()}
        </p>
      ) : null}
    </div>
  )
}

export { LanguageSelect, languageSelectVariants }
