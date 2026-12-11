import * as React from "react"
import { BellIcon as Bell, ChecksIcon as Checks } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { notificationPanelVariants, type NotificationPanelVariantProps } from "./notification-panel.variants"
import type { NotificationPanelItem, NotificationPanelProps } from "./notification-panel.types"

function NotificationPanel({
  triggerLabel = "Notifications",
  title = "Notifications",
  items,
  emptyLabel = "All caught up.",
  align = "end",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  onItemClick,
  onMarkRead,
  onMarkAllRead,
  className,
  variant,
  size = "md",
  ...props
}: NotificationPanelProps & NotificationPanelVariantProps) {
  const seeded = React.useMemo(() => items ?? [], [items])
  const [state, setState] = React.useState<NotificationPanelItem[]>(seeded)
  const unreadCount = state.filter((i) => i.unread).length
  const width = size === "sm" ? "w-72" : size === "lg" ? "w-96" : "w-80"

  function markRead(item: NotificationPanelItem) {
    setState((prev) => prev.map((r) => (r.id === item.id ? { ...r, unread: false } : r)))
    onMarkRead?.(item.id, item)
  }

  function markAll() {
    const unread = state.filter((i) => i.unread)
    setState((prev) => prev.map((r) => ({ ...r, unread: false })))
    onMarkAllRead?.(unread)
  }

  return (
    <div data-slot="notification-panel" className={cn(notificationPanelVariants({ variant, size }), className)} {...props}>
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger render={<Button variant="secondary" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} className="max-sm:h-11" aria-label={unreadCount ? triggerLabel + ", " + unreadCount + " unread" : triggerLabel} />}>
          <Bell weight="light" aria-hidden="true" data-icon="inline-start" />
          <span className="max-w-32 truncate">{triggerLabel}</span>
          {unreadCount ? <Badge variant="default" className="font-dotmatrix text-xs">{unreadCount}</Badge> : null}
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          // Non-modal: pointer opens keep focus on the trigger; keyboard opens
          // move focus into the list so its rows are reachable.
          initialFocus={(openType) => openType === "keyboard"}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            "max-sm:[&_button]:min-h-11"
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <PopoverHeader>
              <PopoverTitle>{title}</PopoverTitle>
            </PopoverHeader>
            <Button type="button" size="xs" variant="ghost" className="max-sm:h-11" disabled={unreadCount === 0} onClick={markAll}>
              Mark all read
            </Button>
          </div>
          {state.length ? (
            <ul className="s02-list-in flex flex-col gap-0.5">
              {state.map((item) => (
                <li key={item.id} className="flex items-start gap-2 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 focus-within:bg-accent/80">
                  {item.unread ? <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" /> : <span aria-hidden="true" className="mt-1.5 size-2 shrink-0" />}
                  <button
                    type="button"
                    onClick={() => onItemClick?.(item)}
                    className="min-w-0 flex-1 rounded-md text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span className="block truncate text-sm font-normal text-foreground">{item.title}</span>
                    {item.description ? <span className="block truncate text-xs font-normal text-muted-foreground">{item.description}</span> : null}
                    <span className="block font-dotmatrix text-xs text-muted-foreground">{item.time}</span>
                  </button>
                  {item.unread ? (
                    <Button type="button" variant="ghost" size="icon-xs" className="max-sm:size-11" aria-label={"Mark " + item.title + " as read"} onClick={() => markRead(item)}>
                      <Checks weight="light" aria-hidden="true" />
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-1 py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { NotificationPanel }
