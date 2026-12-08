import * as React from "react"

import { cn } from "@/lib/utils"

interface KanbanCard {
  id: string
  title: string
  meta?: string
}

interface KanbanColumn {
  id: string
  title: string
  cards: KanbanCard[]
}

interface DragState {
  cardId: string
  fromColumn: string
}

function KanbanBoard({
  columns: initialColumns,
  onMove,
  className,
}: {
  columns: KanbanColumn[]
  onMove?: (cardId: string, toColumn: string) => void
  className?: string
}) {
  const [columns, setColumns] = React.useState(initialColumns)
  const [dragging, setDragging] = React.useState<DragState | null>(null)
  const [overColumn, setOverColumn] = React.useState<string | null>(null)

  React.useEffect(() => {
    setColumns(initialColumns)
  }, [initialColumns])

  function drop(columnId: string) {
    if (!dragging) return
    const source = columns.find((column) => column.id === dragging.fromColumn)
    const card = source?.cards.find((item) => item.id === dragging.cardId)
    if (!card) return
    setColumns((current) =>
      current.map((column) => {
        if (column.id === dragging.fromColumn) {
          return { ...column, cards: column.cards.filter((item) => item.id !== dragging.cardId) }
        }
        if (column.id === columnId) return { ...column, cards: [...column.cards, card] }
        return column
      }),
    )
    onMove?.(dragging.cardId, columnId)
    setDragging(null)
    setOverColumn(null)
  }

  return (
    <div
      data-slot="kanban-board"
      className={cn("flex w-full items-start gap-3 overflow-x-auto pb-2", className)}
    >
      {columns.map((column) => (
        <div
          key={column.id}
          onDragOver={(event) => {
            event.preventDefault()
            setOverColumn(column.id)
          }}
          onDragLeave={() => setOverColumn((current) => (current === column.id ? null : current))}
          onDrop={(event) => {
            event.preventDefault()
            drop(column.id)
          }}
          className={cn(
            "flex w-56 shrink-0 flex-col gap-2 rounded-2xl p-2 transition-colors duration-200 ease-[var(--ease-snappy)]",
            overColumn === column.id ? "bg-brand/10" : "bg-muted/30",
          )}
        >
          <div className="flex items-center justify-between px-1.5 pt-1">
            <p className="text-micro">{column.title}</p>
            <span className="font-dotmatrix text-xs text-muted-foreground">{column.cards.length}</span>
          </div>
          {column.cards.map((card) => (
            <div
              key={card.id}
              draggable
              onDragStart={() => setDragging({ cardId: card.id, fromColumn: column.id })}
              onDragEnd={() => {
                setDragging(null)
                setOverColumn(null)
              }}
              className={cn(
                "cursor-grab rounded-xl bg-card p-3 shadow-[var(--shadow-surface)] transition-all duration-200 ease-[var(--ease-snappy)] hover:scale-[1.01] active:cursor-grabbing",
                dragging?.cardId === card.id && "opacity-40",
              )}
            >
              <p className="text-sm font-normal text-foreground">{card.title}</p>
              {card.meta ? (
                <p className="mt-1 font-dotmatrix text-[0.65rem] text-muted-foreground">{card.meta}</p>
              ) : null}
            </div>
          ))}
          {column.cards.length === 0 ? (
            <p className="px-2 py-4 text-center text-xs font-normal text-muted-foreground">
              Drop cards here
            </p>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export { KanbanBoard }
export type { KanbanCard, KanbanColumn }
