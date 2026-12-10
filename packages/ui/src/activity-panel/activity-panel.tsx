import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { activityPanelVariants, type ActivityPanelVariantProps } from "./activity-panel.variants"
import type { ActivityPanelKind, ActivityPanelProps } from "./activity-panel.types"

type Filter = "all" | ActivityPanelKind

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mention", label: "Mentions" },
  { id: "failure", label: "Failures" },
]

const DOT: Record<ActivityPanelKind, string> = {
  event: "bg-brand",
  mention: "bg-rx-sky",
  failure: "bg-rx-rose",
  success: "bg-rx-emerald",
}

function ActivityPanel({
  title = "Activity",
  items,
  emptyLabel = "No activity yet.",
  onItemClick,
  className,
  variant,
  size = "md",
  ...props
}: ActivityPanelProps & ActivityPanelVariantProps) {
  const [filter, setFilter] = React.useState<Filter>("all")
  const list = items ?? []
  const visible = filter === "all" ? list : list.filter((i) => i.kind === filter)
  const unread = list.filter((i) => i.unread).length

  return (
    <section data-slot="activity-panel" aria-label={title} className={cn(activityPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2.5">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        <Badge variant="outline">
          <span className="font-dotmatrix text-xs">{list.length} EVENTS</span>
          {unread ? <span className="font-dotmatrix text-xs text-brand">{unread} NEW</span> : null}
        </Badge>
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter activity">
        {FILTERS.map((f) => (
          <Button
            key={f.id}
            type="button"
            size="xs"
            className="max-sm:h-11"
            variant={filter === f.id ? "secondary" : "ghost"}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        Showing {visible.length} of {list.length} events
      </p>
      {visible.length ? (
        <ul className="flex flex-col gap-0.5 overscroll-contain">
          {visible.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onItemClick?.(item)}
                className="flex min-h-8 w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11"
              >
                <span aria-hidden="true" className={cn("mt-1.5 size-2 shrink-0 rounded-full", DOT[item.kind])} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">
                    {item.actor} <span className="text-muted-foreground">{item.action}</span>
                  </span>
                  {item.meta ? <span className="block truncate font-dotmatrix text-xs text-muted-foreground">{item.meta}</span> : null}
                </span>
                {item.unread ? <span className="sr-only">Unread</span> : null}
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{item.time}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      )}
    </section>
  )
}

export { ActivityPanel }
