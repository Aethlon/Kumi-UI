import * as React from "react"
import {
  PlainListIcon as List,
  LayoutGridIcon as SquaresFour,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { viewSwitcherVariants, type ViewSwitcherVariantProps } from "./view-switcher.variants"
import type { ViewMode, ViewSwitcherProps } from "./view-switcher.types"

const OPTIONS: { value: ViewMode; label: string; Icon: PhosphorIcon }[] = [
  { value: "list", label: "List", Icon: List },
  { value: "grid", label: "Grid", Icon: SquaresFour },
]

/* Segmented list/grid switcher. Controlled via `value`/`onValueChange`
   or uncontrolled via `defaultValue`. The active item carries
   `aria-pressed` from the shared ToggleGroup primitive; re-clicking the
   active mode is a no-op so state never empties. */
function ViewSwitcher({
  value,
  defaultValue = "list",
  onValueChange,
  label = "View",
  iconOnly = false,
  disabled = false,
  variant,
  size,
  id,
  className,
}: ViewSwitcherProps & ViewSwitcherVariantProps) {
  const [internal, setInternal] = React.useState<ViewMode>(defaultValue)
  const current = value ?? internal

  function select(next: ViewMode) {
    if (next === current) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="view-switcher"
      data-mode={current}
      id={id}
      className={cn(viewSwitcherVariants({ variant, size }), className)}
    >
      <ToggleGroup
        aria-label={label}
        variant="outline"
        size={size === "sm" ? "sm" : "default"}
        value={[current]}
        disabled={disabled}
        onValueChange={(values) => {
          const next = values[0] as ViewMode | undefined
          if (next) select(next)
        }}
        className="flex-wrap"
      >
        {OPTIONS.map(({ value: optionValue, label: optionLabel, Icon }) => (
          <ToggleGroupItem
            key={optionValue}
            value={optionValue}
            aria-label={optionLabel}
            title={optionLabel}
            className="focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Icon size={16} weight="light" aria-hidden />
            {iconOnly ? <span className="sr-only">{optionLabel}</span> : optionLabel}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export { ViewSwitcher }
