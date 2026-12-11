import { ClockIcon as Clock, FlagIcon as Flag, KanbanIcon as Kanban } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { boardViewVariants, type BoardViewVariantProps } from "./board-view.variants"
import type { BoardCard, BoardColumn, BoardPriority, BoardTone, BoardViewProps } from "./board-view.types"

const TONE_DOT: Record<BoardTone, string> = {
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

const PRIORITY_CLASS: Record<BoardPriority, string> = {
  low: "text-muted-foreground/60",
  normal: "text-muted-foreground",
  high: "text-rx-amber",
  urgent: "text-rx-rose",
}

function BoardView({
  columns,
  selectedId,
  onSelect,
  emptyTitle = "No columns yet",
  emptyDescription = "Stages you add will appear here, left to right.",
  emptyColumnLabel = "No cards",
  className,
  variant,
  size,
  children,
  ...props
}: BoardViewProps & BoardViewVariantProps) {
  const renderCard = (card: BoardCard, column: BoardColumn) => {
    const selected = selectedId === card.id
    const interactive = Boolean(onSelect)
    const body = (
      <>
        <span className="flex items-start gap-1.5">
          <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{card.title}</span>
          {card.priority ? (
            <Flag
              size={14}
              weight="light"
              aria-label={card.priority}
              className={cn("mt-0.5 shrink-0", PRIORITY_CLASS[card.priority])}
            />
          ) : null}
        </span>
        {card.description ? (
          <span className="truncate text-xs font-normal text-muted-foreground">{card.description}</span>
        ) : null}
        {card.labels && card.labels.length > 0 ? (
          <span className="flex flex-wrap gap-1">
            {card.labels.map((label) => (
              <span
                key={label}
                className="max-w-28 truncate rounded-md bg-muted px-1.5 py-0.5 text-[0.65rem] font-normal text-muted-foreground"
              >
                {label}
              </span>
            ))}
          </span>
        ) : null}
        <span className="flex items-center gap-2">
          {card.meta ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{card.meta}</span> : null}
          {card.due ? (
            <span className="flex items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
              <Clock size={12} weight="light" aria-hidden="true" />
              {card.due}
            </span>
          ) : null}
          {card.assignee ? (
            <span
              aria-label={`Assigned to ${card.assignee}`}
              className="ml-auto grid size-6 shrink-0 place-items-center rounded-full bg-accent font-dotmatrix text-[0.6rem] text-foreground"
            >
              {card.assignee}
            </span>
          ) : null}
        </span>
      </>
    )
    const cardClass = cn(
      "flex min-h-11 w-full flex-col gap-1.5 rounded-lg border border-border/35 bg-card p-2.5 text-left shadow-[var(--shadow-surface)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
      interactive && "cursor-pointer hover:border-border/60 hover:bg-accent/50 focus-visible:border-border/60 focus-visible:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99]",
      selected && "border-brand/60 bg-accent",
    )
    if (interactive) {
      return (
        <button
          key={card.id}
          type="button"
          data-slot="board-view-card"
          aria-current={selected ? "true" : undefined}
          aria-label={`${card.title}, in ${column.title}`}
          onClick={() => onSelect?.(card.id, card, column)}
          className={cardClass}
        >
          {body}
        </button>
      )
    }
    return (
      <article key={card.id} data-slot="board-view-card" className={cardClass}>
        {body}
      </article>
    )
  }

  return (
    <div data-slot="board-view" className={cn(boardViewVariants({ variant, size }), className)} {...props}>
      {!columns || columns.length === 0 ? (
        children ?? (
          <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/35 bg-card px-4 py-8 text-center shadow-[var(--shadow-surface)]">
            <Kanban size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )
      ) : (
        <div
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-contain pb-1 [scrollbar-width:thin]"
          role="group"
          aria-label="Board columns"
        >
          {columns.map((column) => (
            <section
              key={column.id}
              data-slot="board-view-column"
              aria-label={column.title}
              className="flex w-60 shrink-0 snap-start flex-col gap-2 rounded-2xl border border-border/35 bg-muted/40 p-2.5 sm:w-64 sm:flex-1"
            >
              <div className="flex items-center gap-2 px-1">
                <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", TONE_DOT[column.tone ?? "muted"])} />
                <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{column.title}</h3>
                <Badge variant="outline" className="font-dotmatrix">
                  {column.cards.length}
                </Badge>
              </div>
              {column.cards.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border/35 px-2 py-3 text-center text-xs font-normal text-muted-foreground">
                  {emptyColumnLabel}
                </p>
              ) : (
                <div className="flex flex-col gap-2">{column.cards.map((card) => renderCard(card, column))}</div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export { BoardView }
