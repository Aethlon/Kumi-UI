import * as React from "react"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Checkbox } from "../checkbox/checkbox"
import { checkboxCardVariants, type CheckboxCardVariantProps } from "./checkbox-card.variants"
import type { CheckboxCardProps } from "./checkbox-card.types"

function CheckboxCard({
  id, title, description, meta, icon, checked, defaultChecked = false,
  onCheckedChange, disabled, className, variant, size,
}: CheckboxCardProps & CheckboxCardVariantProps) {
  const [internal, setInternal] = React.useState(defaultChecked)
  const isChecked = checked ?? internal

  function update(next: boolean) {
    if (disabled) return
    if (checked === undefined) setInternal(next)
    onCheckedChange?.(next)
  }

  // Long press is a selection shortcut for the whole card: holding the
  // card (with a visible progress bar) toggles exactly once, and the
  // trailing click is suppressed by the hook. A quick click toggles on
  // release as before, and the embedded checkbox remains the full
  // keyboard path (Space/Enter) - the hold is never the only way.
  const longPress = useLongPress({
    disabled: !!disabled,
    onLongPress: () => update(!isChecked),
  })

  return (
    <div
      data-slot="checkbox-card"
      data-selected={isChecked || undefined}
      data-pressing={longPress.pressing || undefined}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-slot=checkbox]")) return
        update(!isChecked)
      }}
      onPointerDown={longPress.handlers.onPointerDown}
      onPointerMove={longPress.handlers.onPointerMove}
      onPointerUp={longPress.handlers.onPointerUp}
      onPointerCancel={longPress.handlers.onPointerCancel}
      onPointerLeave={longPress.handlers.onPointerLeave}
      onKeyDown={longPress.handlers.onKeyDown}
      onClickCapture={longPress.handlers.onClickCapture}
      className={cn(
        checkboxCardVariants({ variant, size, selected: isChecked }),
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <span className="mt-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          id={id}
          aria-label={title}
          checked={isChecked}
          disabled={disabled}
          onCheckedChange={(next) => update(next === true)}
        />
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="text-sm font-normal text-foreground">
          {title}
          {isChecked ? <span className="sr-only"> (selected)</span> : null}
        </span>
        {description ? (
          <span className="text-sm font-normal text-muted-foreground">{description}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {meta ? <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span> : null}
        {icon}
      </span>
      <span
        aria-hidden
        data-slot="checkbox-card-hold-progress"
        className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 origin-left rounded-full bg-brand"
        style={{
          transform: `scaleX(${longPress.pressing ? 1 : 0})`,
          transitionProperty: "transform",
          transitionDuration: `${longPress.pressing ? longPress.threshold : 120}ms`,
          transitionTimingFunction: "linear",
        }}
      />
    </div>
  )
}

export { CheckboxCard }
