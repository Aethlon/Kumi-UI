import * as React from "react"
import { Bell } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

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
  const unread = items.filter((item) => item.unread).length

  function markAllRead() {
    setItems((current) => current.map((item) => ({ ...item, unread: false })))
    onMarkAllRead?.()
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative" />
        }
      >
        <Bell weight="light" />
        {unread > 0 ? (
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand"
          />
        ) : null}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 pt-3">
          <PopoverHeader className="p-0">
            <PopoverTitle>Notifications</PopoverTitle>
          </PopoverHeader>
          {unread > 0 ? (
            <Button variant="ghost" size="sm" onClick={markAllRead}>
              Mark all read
            </Button>
          ) : null}
        </div>
        <div className="grid gap-1 p-2">
          {items.length === 0 ? (
            <p className="px-2 py-6 text-center text-sm font-normal text-muted-foreground">
              {emptyText}
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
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
