import * as React from "react"
import {
  ArchiveIcon as Archive,
  ChecksIcon as Checks,
  PaperPlaneTiltIcon as PaperPlaneTilt,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { inboxPanelVariants, type InboxPanelVariantProps } from "./inbox-panel.variants"
import type { InboxPanelItem, InboxPanelProps } from "./inbox-panel.types"

function initials(label: string) {
  return label.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?"
}

function InboxPanel({
  title = "Inbox",
  items,
  emptyLabel = "Inbox zero. Nothing needs you.",
  onReply,
  onArchive,
  onMarkRead,
  className,
  variant,
  size = "md",
  ...props
}: InboxPanelProps & InboxPanelVariantProps) {
  const seeded = React.useMemo(() => items ?? [], [items])
  const [state, setState] = React.useState<InboxPanelItem[]>(seeded)
  const unread = state.filter((i) => i.unread).length

  function archive(item: InboxPanelItem) {
    setState((prev) => prev.filter((r) => r.id !== item.id))
    onArchive?.(item)
  }

  function markRead(item: InboxPanelItem) {
    setState((prev) => prev.map((r) => (r.id === item.id ? { ...r, unread: false } : r)))
    onMarkRead?.(item)
  }

  return (
    <section data-slot="inbox-panel" aria-label={title} className={cn(inboxPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2.5">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        <Badge variant="outline">
          <span className="font-dotmatrix text-xs">{state.length} THREADS</span>
          {unread ? <span className="font-dotmatrix text-xs text-brand">{unread} UNREAD</span> : null}
        </Badge>
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {state.length} threads, {unread} unread
      </p>
      {state.length ? (
        <ul className="flex flex-col gap-1.5 overscroll-contain">
          {state.map((item) => (
            <li key={item.id} className="flex min-w-0 flex-wrap items-start gap-2.5 rounded-lg border border-border/35 bg-background px-3 py-2.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-within:bg-accent/60">
              <Avatar size="sm" aria-hidden="true" className="mt-0.5">
                <AvatarFallback>{initials(item.sender)}</AvatarFallback>
              </Avatar>
              <span className="relative mt-1.5 size-2 shrink-0">
                {item.unread ? <span aria-hidden="true" className="absolute inset-0 rounded-full bg-brand" /> : null}
                {item.unread ? <span className="sr-only">Unread</span> : null}
              </span>
              <span className="min-w-0 flex-1 basis-40">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-normal text-foreground">{item.sender}</span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{item.time}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-normal text-foreground">{item.subject}</span>
                  {item.tag ? <Badge variant="secondary">{item.tag}</Badge> : null}
                </span>
                {item.preview ? <span className="block truncate text-xs font-normal text-muted-foreground">{item.preview}</span> : null}
              </span>
              <span className="flex shrink-0 items-center gap-0.5 max-sm:ml-auto">
                {item.unread ? (
                  <Button type="button" variant="ghost" size="icon-sm" className="max-sm:size-11" aria-label={"Mark " + item.subject + " as read"} onClick={() => markRead(item)}>
                    <Checks weight="light" aria-hidden="true" />
                  </Button>
                ) : null}
                <Button type="button" variant="ghost" size="icon-sm" className="max-sm:size-11" aria-label={"Reply to " + item.sender} onClick={() => onReply?.(item)}>
                  <PaperPlaneTilt weight="light" aria-hidden="true" />
                </Button>
                <Button type="button" variant="ghost" size="icon-sm" className="max-sm:size-11" aria-label={"Archive " + item.subject} onClick={() => archive(item)}>
                  <Archive weight="light" aria-hidden="true" />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      )}
    </section>
  )
}

export { InboxPanel }
