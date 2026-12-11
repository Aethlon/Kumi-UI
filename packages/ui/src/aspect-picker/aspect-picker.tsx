import * as React from "react"

import { cn } from "@kumi/utils"
import { aspectPickerVariants, type AspectPickerVariantProps } from "./aspect-picker.variants"
import { DEFAULT_ASPECT_OPTIONS, type AspectPickerProps } from "./aspect-picker.types"

function AspectPicker({
  className,
  variant,
  size,
  options = DEFAULT_ASPECT_OPTIONS,
  value,
  defaultValue = "1:1",
  onValueChange,
  disabled = false,
  ...props
}: AspectPickerProps & AspectPickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const active = value ?? internal
  const selected = options.find((o) => o.id === active)

  function choose(id: string) {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled || options.length === 0) return
    const currentIndex = Math.max(0, options.findIndex((o) => o.id === active))
    let nextIndex: number | undefined
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (currentIndex + 1) % options.length
        break
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (currentIndex - 1 + options.length) % options.length
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = options.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    const next = options[nextIndex]
    if (!next) return
    choose(next.id)
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <div data-slot="aspect-picker" className={cn(aspectPickerVariants({ variant, size }), className)} {...props}>
      <div role="radiogroup" aria-label="Aspect ratio" aria-disabled={disabled || undefined} onKeyDown={handleKeyDown} className="grid min-w-0 grid-cols-3 gap-2 sm:grid-cols-6">
        {options.map((option, index) => {
          const isSelected = active === option.id
          const scale = Math.min(52 / option.width, 36 / option.height)
          return (
            <button
              key={option.id}
              ref={(el) => {
                buttonRefs.current[index] = el
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Aspect ratio ${option.label}`}
              disabled={disabled}
              onClick={() => choose(option.id)}
              data-slot="aspect-picker-option"
              className={cn(
                "flex min-h-11 min-w-0 cursor-pointer flex-col items-center gap-2 rounded-lg border p-2 transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
                isSelected ? "border-brand/60 bg-accent/60" : "border-border/35 bg-card hover:border-border hover:bg-accent/40 focus-visible:bg-accent/40 active:bg-accent/60",
              )}
            >
              <span className="flex h-11 w-full items-center justify-center" aria-hidden="true">
                <span
                  className={cn("rounded-[3px] border transition-colors duration-150 motion-reduce:transition-none", isSelected ? "border-brand bg-brand/20" : "border-muted-foreground/50 bg-muted/60")}
                  style={{ width: `${Math.max(10, option.width * scale)}px`, height: `${Math.max(10, option.height * scale)}px` }}
                />
              </span>
              <span className="font-dotmatrix text-xs text-foreground tabular-nums">{option.label}</span>
              {option.description ? <span className="truncate text-[0.65rem] font-normal text-muted-foreground">{option.description}</span> : null}
            </button>
          )
        })}
      </div>
      {selected ? (
        <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span aria-hidden className="mr-1.5 inline-block size-1.5 rounded-full bg-brand align-middle" />
          {selected.label} · {selected.width * 256} × {selected.height * 256} AT 256 BASE
        </p>
      ) : null}
    </div>
  )
}

export { AspectPicker }
