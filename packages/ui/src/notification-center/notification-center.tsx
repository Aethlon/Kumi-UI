import * as React from "react"
import { BellIcon as Bell } from "@kumi/icons"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { cn } from "@kumi/utils"

interface NotificationItem {
  id: string
  title: string
  body?: string
  time?: string
  unread?: boolean
}

function NotificationCenter({
  notifications: initial,
  onMarkAllRead,
  emptyText = "No notifications",
}: {
  notifications: NotificationItem[]
  onMarkAllRead?: () => void
  emptyText?: string
}) {
  const [items, setItems] = React.useState(initial)

  // Follow prop changes so a refreshed feed replaces the local read state.
  React.useEffect(() => {
    setItems(initial)
  }, [initial])

  const unread = items.filter((item) => item.unread).length

  function markAllRead() {
    setItems((current) => current.map((item) => ({ ...item, unread: false })))
    onMarkAllRead?.()
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
            className="relative min-h-11 min-w-11"
          />
        }
      >
        <Bell weight="light" />
        {unread > 0 ? (
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          />
        ) : null}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 pt-3">
          <PopoverHeader className="p-0">
            <PopoverTitle>
              Notifications
              {unread > 0 ? (
                <span className="ml-2 font-dotmatrix text-xs font-normal text-brand tabular-nums">
                  {unread} unread
                </span>
              ) : null}
            </PopoverTitle>
          </PopoverHeader>
          {unread > 0 ? (
            <Button variant="ghost" size="sm" className="min-h-11" onClick={markAllRead}>
              Mark all read
            </Button>
          ) : null}
        </div>
        <div className="grid max-h-80 gap-1 overflow-y-auto overscroll-contain p-2">
          {items.length === 0 ? (
            <p className="px-2 py-6 text-center text-sm font-normal text-muted-foreground">
              {emptyText}
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                data-unread={item.unread || undefined}
                className="flex min-h-11 gap-3 rounded-lg px-2 py-2 transition-[background-color,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted/60"
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    item.unread ? "bg-brand" : "bg-muted-foreground/40",
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-normal text-foreground">{item.title}</p>
                  {item.body ? (
                    <p className="mt-0.5 text-sm font-normal text-muted-foreground">
                      {item.body}
                    </p>
                  ) : null}
                  {item.time ? (
                    <p className="mt-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {item.time}
                    </p>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { NotificationCenter }
export type { NotificationItem }
