import * as React from "react"
import { ChecksIcon as Checks, NewspaperIcon as Newspaper } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { digestCardVariants, type DigestCardVariantProps } from "./digest-card.variants"
import type { DigestCardProps, DigestItem } from "./digest-card.types"

function DigestCard({
  title = "Digest",
  periodLabel,
  subtitle,
  items,
  emptyLabel = "Nothing new in this digest.",
  markAllReadLabel = "Mark all read",
  onItemSelect,
  onMarkAllRead,
  variant,
  className,
  ...props
}: DigestCardProps & DigestCardVariantProps) {
  // Seeded once from the initial items; later prop changes do not reseed read state.
  const [readIds, setReadIds] = React.useState<string[]>(() =>
    items.filter((item) => item.unread === false).map((item) => item.id),
  )

  const unreadItems = items.filter(
    (item) => !readIds.includes(item.id),
  )
  const unreadCount = unreadItems.length

  function openItem(item: DigestItem) {
    setReadIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
    onItemSelect?.(item)
  }

  function markAllRead() {
    const ids = unreadItems.map((item) => item.id)
    setReadIds((prev) => Array.from(new Set([...prev, ...ids])))
    onMarkAllRead?.(ids)
  }

  return (
    <div
      data-slot="digest-card"
      className={cn(digestCardVariants({ variant }), "flex flex-col gap-3 p-4", className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-base font-semibold text-foreground">
            <Newspaper
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground"
            />
            <span className="min-w-0">{title}</span>
            {periodLabel ? (
              <Badge
                variant="secondary"
                className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
              >
                {periodLabel}
              </Badge>
            ) : null}
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <p
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {unreadCount} unread
        </p>
      </div>

      {items.length === 0 ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <>
          <ul className="grid gap-1.5">
            {items.map((item) => {
              const isUnread = !readIds.includes(item.id)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    data-slot="digest-card-item"
                    data-unread={isUnread || undefined}
                    aria-label={`${isUnread ? "Unread: " : ""}${typeof item.title === "string" ? item.title : "digest item"}. Open item`}
                    onClick={() => openItem(item)}
                    className="flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg bg-muted/35 px-3 py-2.5 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 hover:bg-accent active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        isUnread ? "bg-brand" : "bg-border",
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-normal break-words text-foreground">
                        {item.title}
                      </span>
                      {item.meta || item.category ? (
                        <span className="mt-0.5 block font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                          {[item.category, item.meta].filter(Boolean).join(" · ")}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {items.length} items · {readIds.filter((id) => items.some((i) => i.id === id)).length} read
            </span>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={unreadCount === 0}
              onClick={markAllRead}
              className="min-h-11 gap-1.5"
            >
              <Checks size={12} weight="light" aria-hidden data-icon="inline-start" />
              {markAllReadLabel}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export { DigestCard }
