import { PlainListIcon as List } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { listViewVariants, type ListViewVariantProps } from "./list-view.variants"
import type { ListViewItem, ListViewProps, ListViewTone } from "./list-view.types"

const TONE_DOT: Record<ListViewTone, string> = {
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

function ListView({
  items,
  selectedId,
  onSelect,
  emptyTitle = "Nothing here yet",
  emptyDescription = "Rows you add will appear in this list.",
  className,
  variant,
  density,
  children,
  ...props
}: ListViewProps & ListViewVariantProps) {
  const renderItem = (item: ListViewItem) => {
    const selected = selectedId === item.id
    const interactive = Boolean(onSelect)
    const leading =
      item.leading ??
      (item.initials ? (
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-dotmatrix text-[0.65rem] text-foreground">
          {item.initials}
        </span>
      ) : (
        <span aria-hidden="true" className={cn("ml-2.5 size-2 shrink-0 rounded-full", TONE_DOT[item.tone ?? "muted"])} />
      ))
    const body = (
      <>
        {leading}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center gap-2">
            <span className="truncate text-sm font-normal text-foreground">{item.title}</span>
            {item.status ? (
              <Badge variant="secondary" className="shrink-0">
                {item.status}
              </Badge>
            ) : null}
          </span>
          {item.description ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{item.description}</span>
          ) : null}
        </span>
        <span className="flex shrink-0 flex-col items-end gap-0.5">
          {item.value ? <span className="font-dotmatrix text-sm text-foreground tabular-nums">{item.value}</span> : null}
          {item.meta ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{item.meta}</span> : null}
        </span>
      </>
    )
    const rowClass = cn(
      "flex min-h-11 w-full items-center gap-3 px-3 text-left transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
      interactive && "cursor-pointer hover:bg-accent/70 focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:bg-accent/80",
      selected && "bg-accent",
    )
    if (interactive) {
      return (
        <li key={item.id} data-selected={selected || undefined}>
          <button
            type="button"
            data-slot="list-view-row"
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
      <li key={item.id} data-selected={selected || undefined}>
        <div data-slot="list-view-row" className={rowClass}>
          {body}
        </div>
      </li>
    )
  }

  return (
    <div data-slot="list-view" className={cn(listViewVariants({ variant, density }), className)} {...props}>
      {!items || items.length === 0 ? (
        children ?? (
          <div className="flex flex-col items-center gap-1.5 px-4 py-8 text-center">
            <List size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )
      ) : (
        <ul className="s02-list-in divide-y divide-border/35">{items.map(renderItem)}</ul>
      )}
    </div>
  )
}

export { ListView }
