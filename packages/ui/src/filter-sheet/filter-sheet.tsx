import * as React from "react"
import { FunnelSimpleIcon as FunnelSimple } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "../sheet/sheet"
import { filterSheetVariants, type FilterSheetVariantProps } from "./filter-sheet.variants"
import type { FilterSheetGroup, FilterSheetProps } from "./filter-sheet.types"

const DEFAULT_GROUPS: FilterSheetGroup[] = [
  {
    id: "status",
    label: "Status",
    options: [
      { id: "active", label: "Active", count: 12 },
      { id: "paused", label: "Paused", count: 3 },
      { id: "failed", label: "Failed", count: 1 },
    ],
  },
  {
    id: "channel",
    label: "Channel",
    options: [
      { id: "telemetry", label: "Telemetry", count: 8 },
      { id: "alerts", label: "Alerts", count: 5 },
      { id: "system", label: "System", count: 2 },
    ],
  },
]

function FilterSheet({
  groups,
  value,
  defaultValue = [],
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Filters",
  title = "Filters",
  description = "Changes apply when you confirm.",
  applyLabel = "Apply filters",
  clearLabel = "Clear all",
  side = "bottom",
  id,
  className,
  variant,
  size,
}: FilterSheetProps & FilterSheetVariantProps) {
  const all = groups ?? DEFAULT_GROUPS
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue)
  const [draft, setDraft] = React.useState<string[]>(value ?? defaultValue)
  const committed = value ?? internalValue
  const open = openProp ?? internalOpen

  function setOpen(next: boolean) {
    if (next) setDraft(committed)
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  function toggle(optionId: string, checked: boolean) {
    setDraft((prev) => (checked ? [...new Set([...prev, optionId])] : prev.filter((item) => item !== optionId)))
  }

  function apply() {
    if (value === undefined) setInternalValue(draft)
    onValueChange?.(draft)
    setOpen(false)
  }

  function clear() {
    setDraft([])
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            data-slot="filter-sheet"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            aria-label={committed.length > 0 ? `${triggerLabel}, ${committed.length} active` : triggerLabel}
            className={cn(filterSheetVariants({ variant, size }), "focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <FunnelSimple size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="shrink-0">{triggerLabel}</span>
        {committed.length > 0 ? (
          <span className="rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs text-foreground" aria-hidden>
            {committed.length}
          </span>
        ) : null}
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            {description}{" "}
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {draft.length} SELECTED
            </span>
          </SheetDescription>
        </SheetHeader>
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto overscroll-contain px-4 pb-2">
          {all.map((group) => (
            <fieldset key={group.id} className="grid gap-1.5">
              <legend className="mb-1 font-dotmatrix text-xs text-muted-foreground">{group.label.toUpperCase()}</legend>
              {group.options.map((option) => {
                const checked = draft.includes(option.id)
                return (
                  <div
                    key={option.id}
                    className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-within:ring-3 focus-within:ring-ring/50"
                    onClick={() => toggle(option.id, !checked)}
                  >
                    <Checkbox
                      checked={checked}
                      aria-label={option.label}
                      onCheckedChange={(next) => toggle(option.id, Boolean(next))}
                      onClick={(event) => event.stopPropagation()}
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{option.label}</span>
                    {option.count !== undefined ? (
                      <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                        {option.count}
                      </span>
                    ) : null}
                  </div>
                )
              })}
            </fieldset>
          ))}
        </div>
        <SheetFooter className="flex-row items-center justify-between gap-2 border-t border-border/35">
          <Button type="button" variant="ghost" size="sm" disabled={draft.length === 0} onClick={clear} className="max-sm:min-h-11">
            {clearLabel}
          </Button>
          <Button type="button" size="sm" onClick={apply} className="max-sm:min-h-11">
            {applyLabel}
            {draft.length > 0 ? <span className="font-dotmatrix text-xs">({draft.length})</span> : null}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export { FilterSheet }
