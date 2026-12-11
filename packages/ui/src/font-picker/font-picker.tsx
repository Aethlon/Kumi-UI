import * as React from "react"

import { Badge } from "../badge/badge"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { fontPickerVariants, type FontPickerVariantProps } from "./font-picker.variants"
import type { FontOption, FontPickerProps } from "./font-picker.types"

const DEFAULT_FONTS: FontOption[] = [
  { value: "sans", label: "System sans", family: "system-ui, -apple-system, 'Segoe UI', sans-serif" },
  { value: "serif", label: "Georgia serif", family: "Georgia, 'Times New Roman', serif" },
  { value: "times", label: "Times", family: "'Times New Roman', Times, serif" },
  { value: "mono", label: "Courier mono", family: "'Courier New', Courier, monospace" },
  { value: "ui-mono", label: "UI monospace", family: "ui-monospace, SFMono-Regular, Menlo, monospace" },
  { value: "verdana", label: "Verdana", family: "Verdana, Geneva, sans-serif" },
  { value: "trebuchet", label: "Trebuchet", family: "'Trebuchet MS', 'Segoe UI', sans-serif" },
  { value: "palatino", label: "Palatino", family: "Palatino, 'Palatino Linotype', Georgia, serif" },
]

function FontPicker({
  label = "Font",
  fonts = DEFAULT_FONTS,
  value,
  defaultValue,
  onValueChange,
  previewText = "The quick brown fox jumps over the lazy dog.",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: FontPickerProps & FontPickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue ?? fonts[0]?.value ?? "")
  const currentValue = value ?? internal
  const selected = fonts.find((font) => font.value === currentValue) ?? fonts[0]

  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  function select(next: string, focusIndex?: number) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    if (focusIndex !== undefined) btnRefs.current[focusIndex]?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const idx = Math.max(0, fonts.findIndex((f) => f.value === currentValue))
    let next = idx
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = Math.min(fonts.length - 1, idx + 1)
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = fonts.length - 1
    else return
    event.preventDefault()
    select(fonts[next].value, next)
  }

  return (
    <div
      data-slot="font-picker"
      data-value={selected?.value}
      className={cn(fontPickerVariants({ variant, size }), className)}
      {...props}
    >
      <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        onKeyDown={handleKeyDown}
        className="grid max-h-56 gap-1 overflow-y-auto overscroll-contain pr-1"
      >
        {fonts.map((font, i) => {
          const active = font.value === selected?.value
          return (
            <button
              key={font.value}
              ref={(el) => { btnRefs.current[i] = el }}
              tabIndex={active ? 0 : -1}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => select(font.value)}
              className={cn(
                "flex min-h-11 w-full touch-manipulation items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform,box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
                active
                  ? "bg-accent text-foreground shadow-[inset_0_0_0_1px_var(--brand)]"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground",
              )}
            >
              <span className="min-w-0 flex-1 truncate" style={{ fontFamily: font.family }}>
                {previewText}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{font.label}</span>
              {active ? (
                <span className="s02-pop-in inline-flex shrink-0">
                  <CheckIcon className="text-brand" aria-hidden />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
      {selected ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-2.5">
          <p
            key={selected.value}
            className="s02-pop-in min-w-0 flex-1 text-base font-normal text-foreground"
            style={{ fontFamily: selected.family }}
          >
            {previewText}
          </p>
          <Badge key={`badge-${selected.value}`} variant="secondary" className="s02-pop-in font-dotmatrix">
            {selected.value}
          </Badge>
        </div>
      ) : null}
    </div>
  )
}

export { FontPicker, DEFAULT_FONTS as DEFAULT_FONT_OPTIONS }
