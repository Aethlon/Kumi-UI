import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CalendarView } from "./calendar-view"
import Example from "./examples/calendar-view"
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

  it("nav buttons are 44px touch targets and the events panel opens with data-open", () => {
    const { container } = render(<CalendarView events={EVENTS} month="2026-12" today="2026-12-10" />)
    expect(screen.getByRole("button", { name: "Next month" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Previous month" }).className).toContain("min-w-11")
    const panel = container.querySelector('[data-slot="calendar-view-events"]')
    expect(panel?.querySelector("[data-open]")).toBeNull()
    expect(screen.getByText("Select a day to see its events.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "18 December 2026, 1 event" }))
    expect(panel?.querySelector("[data-open]")?.getAttribute("data-open")).toBe("true")
    expect(screen.getByText("Maintenance window")).toBeTruthy()
  })

  it("living example hands over on first interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Firmware review")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("moves months internally when uncontrolled", () => {
    render(<CalendarView events={EVENTS} defaultMonth="2026-12" today="2026-12-10" />)
    fireEvent.click(screen.getByRole("button", { name: "Previous month" }))
    expect(screen.getByText("November 2026")).toBeTruthy()
  })
})
