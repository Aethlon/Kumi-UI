import { CalendarBlankIcon as CalendarBlank } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { agendaViewVariants, type AgendaViewVariantProps } from "./agenda-view.variants"
import type { AgendaItem, AgendaItemStatus, AgendaTone, AgendaViewProps } from "./agenda-view.types"

const TONE_BAR: Record<AgendaTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  brand: "bg-brand",
  muted: "bg-muted-foreground/50",
}

const STATUS_META: Record<AgendaItemStatus, { label: string; dot: string; badge: "secondary" | "default" | "outline" | "destructive" }> = {
  upcoming: { label: "Upcoming", dot: "bg-muted-foreground/60", badge: "outline" },
  live: { label: "Live", dot: "bg-rx-emerald", badge: "secondary" },
  done: { label: "Done", dot: "bg-rx-sky", badge: "outline" },
  "needs-you": { label: "Needs you", dot: "bg-rx-rose", badge: "destructive" },
}

function AgendaView({
  days,
  items,
  todayLabel = "Today",
  selectedId,
  onSelect,
  emptyTitle = "Nothing scheduled",
  emptyDescription = "Items you add will appear here in day order.",
  className,
  variant,
  size,
  children,
  ...props
}: AgendaViewProps & AgendaViewVariantProps) {
  const resolvedDays =
    days ?? (items ? [{ id: "today", label: todayLabel, items }] : [])

  const renderItem = (item: AgendaItem) => {
    const status = item.status ? STATUS_META[item.status] : undefined
    const selected = selectedId === item.id
    const interactive = Boolean(onSelect)
    const body = (
      <>
        <span aria-hidden="true" className={cn("w-1 shrink-0 self-stretch rounded-full", TONE_BAR[item.tone ?? "muted"])} />
        <span className="flex w-16 shrink-0 flex-col gap-0.5 pt-0.5 sm:w-20">
          {item.start ? (
            <span className="font-dotmatrix text-xs text-foreground">
              {item.start}
              {item.end ? <span className="text-muted-foreground"> – {item.end}</span> : null}
            </span>
          ) : (
            <span className="font-dotmatrix text-xs text-muted-foreground">—</span>
          )}
          {item.location ? <span className="truncate text-xs text-muted-foreground">{item.location}</span> : null}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm font-normal text-foreground">{item.title}</span>
          {item.description ? <span className="truncate text-xs font-normal text-muted-foreground">{item.description}</span> : null}
          {item.meta ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{item.meta}</span> : null}
        </span>
        {status ? (
          <Badge variant={status.badge} className="shrink-0 gap-1.5">
            <span aria-hidden="true" className={cn("size-1.5 rounded-full", status.dot)} />
            {status.label}
          </Badge>
        ) : null}
      </>
    )
    const rowClass = cn(
      "flex min-h-11 w-full items-stretch gap-3 rounded-lg px-2.5 py-2 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
      interactive &&
        "cursor-pointer hover:bg-accent/70 focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99]",
      selected && "bg-accent",
    )
    if (interactive) {
      return (
        <li key={item.id}>
          <button
            type="button"
            data-slot="agenda-view-item"
            aria-current={selected ? "true" : undefined}
            onClick={() => onSelect?.(item.id, item)}
            className={rowClass}
          >
            {body}
          </button>
        </li>
      )
    }
    return (
      <li key={item.id}>
        <div data-slot="agenda-view-item" className={rowClass}>
          {body}
        </div>
      </li>
    )
  }

  return (
    <div data-slot="agenda-view" className={cn(agendaViewVariants({ variant, size }), className)} {...props}>
      {resolvedDays.length === 0 ? (
        children ?? (
          <div className="flex flex-col items-center gap-1.5 px-4 py-8 text-center">
            <CalendarBlank size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )
      ) : (
        <div className="flex flex-col gap-5">
          {resolvedDays.map((day) => (
            <section key={day.id} data-slot="agenda-view-day" aria-label={day.label} className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2 px-2.5">
                <CalendarBlank size={16} weight="light" aria-hidden="true" className="text-muted-foreground" />
                <h3 className="text-sm font-semibold text-foreground">{day.label}</h3>
                {day.dateLabel ? <span className="font-dotmatrix text-xs text-muted-foreground">{day.dateLabel}</span> : null}
                <Badge variant="outline" className="ml-auto font-dotmatrix">
                  {day.items.length}
                </Badge>
              </div>
              {day.items.length === 0 ? (
                <p className="px-2.5 py-2 text-xs font-normal text-muted-foreground">Nothing scheduled.</p>
              ) : (
                <ul className="flex flex-col">{day.items.map(renderItem)}</ul>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export { AgendaView }
