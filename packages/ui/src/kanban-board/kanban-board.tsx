import * as React from "react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent } from "../card/card"
import { Empty, EmptyDescription } from "../empty/empty"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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
  const [announcement, setAnnouncement] = React.useState("")

  React.useEffect(() => {
    setColumns(initialColumns)
  }, [initialColumns])

  /* One move path for pointer drag and keyboard arrows, so the two can never
     drift apart (title lookup, onMove callback, live-region copy). */
  function move(cardId: string, fromColumn: string, toColumn: string) {
    if (fromColumn === toColumn) return
    const source = columns.find((column) => column.id === fromColumn)
    const target = columns.find((column) => column.id === toColumn)
    const card = source?.cards.find((item) => item.id === cardId)
    if (!card || !target) return

    setColumns((current) =>
      current.map((column) => {
        if (column.id === fromColumn) {
          return { ...column, cards: column.cards.filter((item) => item.id !== cardId) }
        }
        if (column.id === toColumn) return { ...column, cards: [...column.cards, card] }
        return column
      }),
    )
    onMove?.(cardId, toColumn)
    setAnnouncement(`Moved ${card.title} to ${target.title}`)
    setDragging(null)
    setOverColumn(null)
  }

  function drop(toColumn: string) {
    if (!dragging) return
    move(dragging.cardId, dragging.fromColumn, toColumn)
  }

  return (
    <div
      data-slot="kanban-board"
      role="region"
      aria-label="Kanban board"
      className={cn(
        "flex w-full min-w-0 snap-x snap-mandatory items-start gap-3 overflow-x-auto overscroll-x-contain pb-2",
        className,
      )}
    >
      {columns.map((column, columnIndex) => {
        const isOver = overColumn === column.id
        return (
          <div
            key={column.id}
            data-slot="kanban-column"
            data-over={isOver || undefined}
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
              "flex w-64 max-w-[85vw] shrink-0 snap-start flex-col gap-2 rounded-2xl p-2 transition-[background-color,box-shadow,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isOver
                ? "bg-brand/10 ring-1 ring-brand/40"
                : "bg-muted/30",
            )}
          >
            <div className="flex items-center justify-between gap-2 px-1.5 pt-1">
              <p className="text-micro truncate">{column.title}</p>
              <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
                <span key={column.cards.length} className="s02-pop-in motion-reduce:animate-none">
                  {column.cards.length}
                </span>
              </Badge>
            </div>

            <ul role="list" aria-label={`${column.title} cards`} className="flex flex-col gap-2">
              {column.cards.map((card) => {
                const isDragging = dragging?.cardId === card.id
                return (
                  <li key={card.id} className="s02-pop-in motion-reduce:animate-none">
                    <Card
                      data-slot="kanban-card"
                      size="sm"
                      draggable
                      onDragStart={() => setDragging({ cardId: card.id, fromColumn: column.id })}
                      onDragEnd={() => {
                        setDragging(null)
                        setOverColumn(null)
                      }}
                      data-dragging={isDragging || undefined}
                      className={cn(
                        "group/kanban-card cursor-grab transition-[opacity,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] active:cursor-grabbing active:scale-[0.99] motion-reduce:transition-none",
                        isDragging && "opacity-40",
                      )}
                    >
                      <CardContent className="flex flex-col gap-1.5">
                        <p className="text-sm font-normal text-foreground">{card.title}</p>
                        {card.meta ? (
                          <Badge
                            variant="ghost"
                            className="w-fit font-dotmatrix text-[0.65rem] text-muted-foreground"
                          >
                            {card.meta}
                          </Badge>
                        ) : null}
                        <div className="flex items-center justify-end gap-0.5 opacity-100 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:opacity-0 sm:group-focus-within/kanban-card:opacity-100 sm:group-hover/kanban-card:opacity-100">
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Move ${card.title} left`}
                            disabled={columnIndex === 0}
                            onClick={() =>
                              move(card.id, column.id, columns[columnIndex - 1]?.id ?? column.id)
                            }
                            className="size-11 sm:size-6"
                          >
                            <ChevronLeftIcon />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Move ${card.title} right`}
                            disabled={columnIndex === columns.length - 1}
                            onClick={() =>
                              move(card.id, column.id, columns[columnIndex + 1]?.id ?? column.id)
                            }
                            className="size-11 sm:size-6"
                          >
                            <ChevronRightIcon />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                )
              })}
            </ul>

            {column.cards.length === 0 ? (
              <Empty className="s02-pop-in min-h-20 gap-1 border-0 p-2 motion-reduce:animate-none">
                <EmptyDescription className="text-xs">Drop cards here</EmptyDescription>
              </Empty>
            ) : null}
          </div>
        )
      })}

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  )
}

export { KanbanBoard }
export type { KanbanCard, KanbanColumn }
