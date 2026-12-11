import { KeyboardIcon as Keyboard } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { contextPanelVariants, type ContextPanelVariantProps } from "./context-panel.variants"
import type { ContextPanelProps, ContextPanelShortcut } from "./context-panel.types"

const DEFAULT_SHORTCUTS: ContextPanelShortcut[] = [
  { id: "search", label: "Search relays", keys: "Ctrl K", group: "Navigate" },
  { id: "inbox", label: "Open inbox", keys: "Ctrl I", group: "Navigate" },
  { id: "deploy", label: "Deploy", keys: "Ctrl Shift D", group: "Act" },
  { id: "help", label: "Help centre", keys: "F1", group: "Act" },
]

const ARIA_KEYS: Record<string, string> = {
  ctrl: "Control",
  control: "Control",
  cmd: "Meta",
  meta: "Meta",
  alt: "Alt",
  option: "Alt",
  shift: "Shift",
  esc: "Escape",
  enter: "Enter",
  space: "Space",
  tab: "Tab",
  up: "ArrowUp",
  down: "ArrowDown",
  left: "ArrowLeft",
  right: "ArrowRight",
}

/** "Ctrl Shift D" → "Control+Shift+D" for aria-keyshortcuts. */
function toAriaKeyshortcuts(keys: string) {
  return keys
    .split(/\s+/)
    .filter(Boolean)
    .map((key) => ARIA_KEYS[key.toLowerCase()] ?? (key.length === 1 ? key.toUpperCase() : key))
    .join("+")
}

function ContextPanel({
  triggerLabel = "Shortcuts",
  title = "Keyboard shortcuts",
  description = "Press a shortcut to jump, or activate a row.",
  shortcuts,
  footerLabel = "Open help centre",
  align = "center",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  onAction,
  className,
  variant,
  size = "md",
  ...props
}: ContextPanelProps & ContextPanelVariantProps) {
  const list = shortcuts ?? DEFAULT_SHORTCUTS
  const groups: { name: string; rows: ContextPanelShortcut[] }[] = []
  for (const row of list) {
    const name = row.group ?? "General"
    const existing = groups.find((g) => g.name === name)
    if (existing) existing.rows.push(row)
    else groups.push({ name, rows: [row] })
  }
  const width = size === "sm" ? "w-72" : size === "lg" ? "w-96" : "w-80"

  return (
    <div data-slot="context-panel" className={cn(contextPanelVariants({ variant, size }), className)} {...props}>
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger
          render={<Button variant="outline" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} className="max-sm:h-11" />}
        >
          <Keyboard weight="light" aria-hidden="true" data-icon="inline-start" />
          {triggerLabel}
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          // Non-modal: pointer opens keep focus on the trigger; keyboard opens
          // move focus in so the shortcut rows are reachable.
          initialFocus={(openType) => openType === "keyboard"}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            "max-sm:[&_button]:min-h-11"
          )}
        >
          <PopoverHeader>
            <PopoverTitle>{title}</PopoverTitle>
            <PopoverDescription>{description}</PopoverDescription>
          </PopoverHeader>
          <div className="flex flex-col gap-3">
            {groups.map((group) => (
              <div key={group.name} role="group" aria-label={group.name} className="flex flex-col gap-1">
                <p className="px-1 font-dotmatrix text-xs text-muted-foreground">{group.name.toUpperCase()}</p>
                <div className="s02-list-in flex flex-col gap-1">
                  {group.rows.map((row) => (
                    <button
                      key={row.id}
                      type="button"
                      aria-keyshortcuts={toAriaKeyshortcuts(row.keys)}
                      onClick={() => onAction?.(row.id, row)}
                      className="flex min-h-8 items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="truncate text-sm font-normal text-foreground">{row.label}</span>
                      <span aria-hidden="true" className="flex shrink-0 gap-1">
                        {row.keys.split(/\s+/).filter(Boolean).map((key, i) => (
                          <kbd key={i} className="rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-xs text-muted-foreground">{key}</kbd>
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border/35 pt-2.5">
            <Button type="button" size="sm" variant="secondary" className="w-full max-sm:h-11" onClick={() => onAction?.("help")}>{footerLabel}</Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { ContextPanel }
