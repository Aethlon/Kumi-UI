import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "../button/button"
import { XIcon } from "@kumi/icons"
import { easeExit, easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

export interface NotificationStackItem {
  id: string
  title: string
  body?: string
}

const MAX_VISIBLE = 3
const PEEK_Y = 10
const PEEK_SCALE = 0.045

/*
 * NotificationStack — toast-like cards fanned behind each other.
 * The front card is fully readable; cards behind peek above it,
 * offset by translateY / scale / opacity per index. Dismissing
 * the front card (X) promotes the next one up with a layout
 * animation. State is internal, seeded from defaultItems.
 */
function NotificationStack({
  defaultItems = [],
  onDismiss,
  emptyLabel = "All caught up — nothing left.",
  className,
}: {
  defaultItems?: NotificationStackItem[]
  onDismiss?: (item: NotificationStackItem) => void
  emptyLabel?: string
  className?: string
}) {
  const [items, setItems] = React.useState<NotificationStackItem[]>(defaultItems)

  function dismiss(item: NotificationStackItem) {
    setItems((prev) => prev.filter((entry) => entry.id !== item.id))
    onDismiss?.(item)
  }

  const visible = items.slice(0, MAX_VISIBLE)

  return (
    <div data-slot="notification-stack" className={cn("w-full max-w-sm", className)}>
      <div className="flex items-center justify-between gap-3 pb-2">
        <span className="text-micro">Notifications</span>
        <span className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {items.length > 0 ? `${items.length} LEFT` : "0 LEFT"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="animate-[s02-fade-in_180ms_var(--ease-snappy)] rounded-2xl bg-card px-4 py-6 shadow-[var(--shadow-card)] motion-reduce:animate-none">
          <p className="text-center text-sm font-normal text-muted-foreground">
            {emptyLabel}
          </p>
        </div>
      ) : (
        <div className="relative mt-5">
          <AnimatePresence initial={false}>
            {visible.map((item, index) => {
              const isFront = index === 0
              return (
                <motion.div
                  key={item.id}
                  layout
                  data-slot="notification-stack-card"
                  data-front={isFront || undefined}
                  className={cn(
                    "rounded-2xl bg-card shadow-[var(--shadow-card)]",
                    isFront ? "relative" : "absolute inset-0 overflow-hidden",
                  )}
                  style={{ zIndex: MAX_VISIBLE - index }}
                  initial={false}
                  animate={{
                    y: -index * PEEK_Y,
                    scale: 1 - index * PEEK_SCALE,
                    opacity: 1 - index * 0.25,
                  }}
                  exit={{
                    opacity: 0,
                    y: -16,
                    transition: { ...easeExit, duration: 0.2 },
                  }}
                  transition={easeSmooth}
                >
                  <div className="flex items-start gap-3 p-4">
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="text-sm font-normal text-foreground">{item.title}</p>
                      {item.body ? (
                        <p className="text-sm font-normal text-muted-foreground">
                          {item.body}
                        </p>
                      ) : null}
                    </div>
                    {isFront ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Dismiss ${item.title}`}
                        onClick={() => dismiss(item)}
                        className="min-h-11 min-w-11 shrink-0 text-muted-foreground"
                      >
                        <XIcon aria-hidden />
                      </Button>
                    ) : null}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

export { NotificationStack }
