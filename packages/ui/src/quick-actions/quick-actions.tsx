import { Plus } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { quickActionsVariants, type QuickActionsVariantProps } from "./quick-actions.variants"
import type { QuickAction, QuickActionsProps } from "./quick-actions.types"

const DEFAULT_ACTIONS: QuickAction[] = [
  { id: "new-relay", label: "New relay", description: "Start a fresh node" },
  { id: "invite", label: "Invite", description: "Add a teammate" },
  { id: "import", label: "Import", description: "Bring a config in" },
  { id: "report", label: "Report", description: "Export this view" },
]

function QuickActions({
  triggerLabel = "Quick actions",
  title = "Quick actions",
  actions,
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
}: QuickActionsProps & QuickActionsVariantProps) {
  const list = actions ?? DEFAULT_ACTIONS
  const width = size === "sm" ? "w-72" : size === "lg" ? "w-96" : "w-80"

  return (
    <div data-slot="quick-actions" className={cn(quickActionsVariants({ variant, size }), className)} {...props}>
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger render={<Button variant="secondary" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} aria-label={triggerLabel} />}>
          <Plus weight="light" aria-hidden="true" data-icon="inline-start" />
          <span className="max-w-36 truncate">{triggerLabel}</span>
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          className={cn(width, "max-w-[calc(100vw-2rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)] data-open:s02-pop-in data-closed:s02-pop-out")}
        >
          <PopoverHeader>
            <PopoverTitle>{title}</PopoverTitle>
          </PopoverHeader>
          <div className="grid grid-cols-2 gap-1.5">
            {list.map((action) => (
              <Button
                key={action.id}
                type="button"
                variant="secondary"
                disabled={action.disabled}
                onClick={() => onAction?.(action.id, action)}
                className="h-auto flex-col items-start justify-start gap-1 whitespace-normal px-3 py-2.5 text-left hover:scale-100 active:scale-100"
              >
                {action.icon ? <span className="text-muted-foreground">{action.icon}</span> : null}
                <span className="truncate text-sm font-normal">{action.label}</span>
                {action.description ? <span className="text-xs font-normal whitespace-normal text-muted-foreground">{action.description}</span> : null}
              </Button>
            ))}
          </div>
          <p className="font-dotmatrix text-xs text-muted-foreground">{list.length} ACTIONS</p>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { QuickActions }
