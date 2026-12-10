import * as React from "react"
import { Clock } from "@phosphor-icons/react"

import { AgendaView, type AgendaDay } from "@kumi/ui/agenda-view"

const DAYS: AgendaDay[] = [
  {
    id: "mon",
    label: "Monday",
    dateLabel: "DEC 07",
    items: [
      { id: "standup", title: "Team standup", start: "09:00", end: "09:25", location: "Room 4", tone: "sky", status: "done", meta: "#A101" },
      { id: "review", title: "Design review", start: "11:00", end: "12:00", location: "Studio", description: "Q1 board prototype", tone: "violet", status: "live", meta: "#A118" },
      { id: "ship", title: "Ship checklist", start: "15:30", tone: "amber", status: "needs-you", meta: "#A121" },
    ],
  },
  {
    id: "tue",
    label: "Tuesday",
    dateLabel: "DEC 08",
    items: [
      { id: "demo", title: "Customer demo", start: "10:00", end: "11:00", tone: "emerald", status: "upcoming", meta: "#A204" },
      { id: "retro", title: "Sprint retro", start: "16:00", end: "17:00", tone: "muted", status: "upcoming" },
    ],
  },
]

export function AgendaViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("review")
  const selected = DAYS.flatMap((day) => day.items).find((item) => item.id === selectedId)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <AgendaView days={DAYS} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <Clock size={14} weight="light" aria-hidden="true" />
        SELECTED / {selected ? selected.title.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}

export default AgendaViewExample
