import * as React from "react"
import { Gear } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { ChevronDownIcon } from "@kumi/icons"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { Switch } from "../switch/switch"
import { settingsPanelVariants, type SettingsPanelVariantProps } from "./settings-panel.variants"
import type { SettingsPanelItem, SettingsPanelProps } from "./settings-panel.types"

const DEFAULT_ITEMS: SettingsPanelItem[] = [
  { id: "alerts", label: "Email alerts", description: "Failures and recoveries", checked: true },
  { id: "telemetry", label: "Share telemetry", description: "Anonymous latency samples", checked: false },
]

function SettingsPanel({
  triggerLabel = "Settings",
  title = "Settings",
  description = "Changes apply immediately.",
  items,
  align = "end",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  onItemChange,
  className,
  variant,
  size = "md",
  ...props
}: SettingsPanelProps & SettingsPanelVariantProps) {
  const seeded = React.useMemo(() => items ?? DEFAULT_ITEMS, [items])
  const [state, setState] = React.useState<SettingsPanelItem[]>(seeded)
  const width = size === "sm" ? "w-72" : size === "lg" ? "w-96" : "w-80"

  function toggle(item: SettingsPanelItem, checked: boolean) {
    setState((prev) => prev.map((r) => (r.id === item.id ? { ...r, checked } : r)))
    onItemChange?.(item.id, checked, item)
  }

  return (
    <div data-slot="settings-panel" className={cn(settingsPanelVariants({ variant, size }), className)} {...props}>
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger render={<Button variant="secondary" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} className="max-sm:h-11" />}>
          <Gear weight="light" aria-hidden="true" data-icon="inline-start" />
          <span className="max-w-36 truncate">{triggerLabel}</span>
          <ChevronDownIcon aria-hidden="true" className="text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          // Non-modal: pointer opens keep focus on the trigger; keyboard opens
          // move focus to the first switch so the rows are reachable.
          initialFocus={(openType) => openType === "keyboard"}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            // 44px touch target on phones without resizing the switch track.
            "max-sm:[&_[data-slot=switch]]:after:-inset-y-3"
          )}
        >
          <PopoverHeader>
            <PopoverTitle>{title}</PopoverTitle>
            <PopoverDescription>{description}</PopoverDescription>
          </PopoverHeader>
          <div className="s02-list-in flex flex-col gap-1.5">
            {state.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/50 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-normal text-foreground">{item.label}</p>
                  {item.description ? <p className="truncate text-xs font-normal text-muted-foreground">{item.description}</p> : null}
                </div>
                <Switch
                  aria-label={item.label}
                  checked={item.checked ?? false}
                  disabled={item.disabled}
                  onCheckedChange={(checked) => toggle(item, checked)}
                />
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { SettingsPanel }
