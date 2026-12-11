import * as React from "react"
import {
  PlainListIcon as List,
  PanelLeftCloseIcon as SidebarSimple,
  SquareIcon as Square,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { layoutSwitcherVariants, type LayoutSwitcherVariantProps } from "./layout-switcher.variants"
import type { LayoutMode, LayoutSwitcherProps } from "./layout-switcher.types"

const OPTIONS: { value: LayoutMode; label: string; Icon: PhosphorIcon }[] = [
  { value: "single", label: "Single", Icon: Square },
  { value: "split", label: "Split", Icon: SidebarSimple },
  { value: "stacked", label: "Stacked", Icon: List },
]

/* Segmented page-layout switcher (single / split / stacked). Controlled
   via `value`/`onValueChange` or uncontrolled via `defaultValue`. The
   active item carries `aria-pressed`; re-clicking it is a no-op. */
function LayoutSwitcher({
  value,
  defaultValue = "single",
  onValueChange,
  label = "Layout",
  iconOnly = false,
  disabled = false,
  variant,
  size,
  id,
  className,
}: LayoutSwitcherProps & LayoutSwitcherVariantProps) {
  const [internal, setInternal] = React.useState<LayoutMode>(defaultValue)
  const current = value ?? internal

  function select(next: LayoutMode) {
    if (next === current) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="layout-switcher"
      id={id}
      className={cn(layoutSwitcherVariants({ variant, size }), className)}
    >
      <ToggleGroup
        aria-label={label}
        variant="outline"
        size={size === "sm" ? "sm" : "default"}
        value={[current]}
        disabled={disabled}
        onValueChange={(values) => {
          const next = values[0] as LayoutMode | undefined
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
            className="min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-brand sm:min-w-0"
          >
            <Icon size={16} weight="light" aria-hidden />
            {iconOnly ? <span className="sr-only">{optionLabel}</span> : optionLabel}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export { LayoutSwitcher }
