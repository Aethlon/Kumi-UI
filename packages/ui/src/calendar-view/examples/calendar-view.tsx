import { CalendarView } from "@kumi/ui/calendar-view"
import type { CalendarViewEvent } from "@kumi/ui/calendar-view"

const EVENTS: CalendarViewEvent[] = [
  { id: "v1", date: "2026-12-08", title: "Firmware freeze", time: "10:00", tone: "sky" },
  { id: "v2", date: "2026-12-10", title: "Firmware review", time: "09:30", tone: "brand" },
  { id: "v3", date: "2026-12-10", title: "Relay audit", time: "14:00", tone: "emerald" },
  { id: "v4", date: "2026-12-18", title: "Maintenance window", time: "22:00", tone: "amber" },
  { id: "v5", date: "2026-12-24", title: "Holiday freeze begins", tone: "violet" },
]

export function CalendarViewExample() {
  return (
    <div className="w-full">
      <CalendarView events={EVENTS} defaultMonth="2026-12" defaultSelectedDate="2026-12-10" today="2026-12-10" />
    </div>
  )
}

export default CalendarViewExample
