import * as React from "react"

import { KanbanBoard, type KanbanColumn } from "@kumi/ui/kanban-board"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const RUNNING = { id: "3", title: "Consolidate settings panels", meta: "RUNNING" }
const SHIPPED = { id: "4", title: "Token theme tokens", meta: "SHIPPED" }

const COLUMNS: KanbanColumn[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "1", title: "Cache telemetry frames", meta: "P2 · 2D" },
      { id: "2", title: "Retry policy for tools", meta: "P3" },
    ],
  },
  { id: "doing", title: "Doing", cards: [RUNNING] },
  { id: "done", title: "Done", cards: [SHIPPED] },
]

const TITLES = new Map(
  COLUMNS.flatMap((column) => column.cards.map((card) => [card.id, card.title])),
)

/* Drag a card between columns, or focus a card and use the arrow buttons.
   The demo cycles the running card until you take over. */
export default function KanbanBoardDemo() {
  const [tick, setTick] = React.useState(0)
  const [lastMove, setLastMove] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))

  const loopColumns = COLUMNS.map((column) => {
    if (column.id === "doing") return { ...column, cards: tick % 2 === 0 ? [RUNNING] : [] }
    if (column.id === "done") {
      return {
        ...column,
        cards: tick % 2 === 0 ? [SHIPPED] : [SHIPPED, RUNNING],
      }
    }
    return column
  })

  /* Freeze the last autoplayed columns on handover: passing a new identity
     afterwards would reset the board's internal state. */
  const frozen = React.useRef(loopColumns)
  if (!loop.engaged) frozen.current = loopColumns
  const columns = loop.engaged ? frozen.current : loopColumns

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop.pauseProps}>
      <KanbanBoard
        columns={columns}
        onMove={(cardId, toColumn) => {
          loop.engage()
          setLastMove(`${TITLES.get(cardId) ?? cardId} → ${toColumn}`)
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {lastMove ?? "Autoplay: moving the running card · drag or use the arrows to take over"}
      </p>
    </div>
  )
}
