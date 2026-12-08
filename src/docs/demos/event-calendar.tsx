import { EventCalendar } from "@/components/ui/event-calendar"

const today = new Date()
function iso(offset: number) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

export default function EventCalendarDemo() {
  return (
    <EventCalendar
      events={[
        { date: iso(0), title: "Relay maintenance window", time: "03:00" },
        { date: iso(0), title: "Run #2048 review", time: "09:30" },
        { date: iso(2), title: "Deploy REV 2.5.0", time: "14:00" },
        { date: iso(5), title: "Telemetry audit", time: "10:00" },
      ]}
    />
  )
}
