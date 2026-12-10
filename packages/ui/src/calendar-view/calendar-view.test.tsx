import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CalendarView } from "./calendar-view"
import type { CalendarViewEvent } from "./calendar-view.types"

const EVENTS: CalendarViewEvent[] = [
  { id: "v1", date: "2026-12-10", title: "Firmware review", time: "09:30", tone: "brand" },
  { id: "v2", date: "2026-12-10", title: "Relay audit", time: "14:00", tone: "emerald" },
  { id: "v3", date: "2026-12-18", title: "Maintenance window", tone: "amber" },
]

describe("CalendarView", () => {
  it("renders the month grid with event dots and day labels", () => {
    const { container } = render(<CalendarView events={EVENTS} month="2026-12" today="2026-12-10" />)
    expect(screen.getByText("December 2026")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="calendar-view-event-dot"]').length).toBe(3)
    expect(screen.getByRole("button", { name: "10 December 2026, 2 events" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "10 December 2026, 2 events" }).getAttribute("aria-current")).toBe("date")
  })

  it("selecting a day lists its events and reports the selection", () => {
    const onSelectDate = vi.fn()
    render(<CalendarView events={EVENTS} month="2026-12" today="2026-12-10" onSelectDate={onSelectDate} />)
    fireEvent.click(screen.getByRole("button", { name: "10 December 2026, 2 events" }))
    expect(screen.getByText("Firmware review")).toBeTruthy()
    expect(screen.getByText("Relay audit")).toBeTruthy()
    expect(onSelectDate).toHaveBeenCalledWith("2026-12-10", expect.any(Array))
    expect(screen.getByRole("button", { name: "10 December 2026, 2 events" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("moves to the next month and reports it", () => {
    const onMonthChange = vi.fn()
    render(<CalendarView events={EVENTS} month="2026-12" today="2026-12-10" onMonthChange={onMonthChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Next month" }))
    expect(onMonthChange).toHaveBeenCalledWith("2027-01")
  })

  it("moves months internally when uncontrolled", () => {
    render(<CalendarView events={EVENTS} defaultMonth="2026-12" today="2026-12-10" />)
    fireEvent.click(screen.getByRole("button", { name: "Previous month" }))
    expect(screen.getByText("November 2026")).toBeTruthy()
  })
})
