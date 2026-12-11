import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CalendarHeatmap } from "./calendar-heatmap"
import Example from "./examples/calendar-heatmap"
import type { CalendarHeatmapCell } from "./calendar-heatmap.types"

afterEach(cleanup)

const DATA: CalendarHeatmapCell[] = [
  { date: "2026-12-01", value: 4 },
  { date: "2026-12-10", value: 12, label: "Launch day" },
]

describe("CalendarHeatmap", () => {
  it("renders December 2026 with one cell per day and month/weekday labels", () => {
    const { container } = render(<CalendarHeatmap month="2026-12-01" data={DATA} unit="events" />)
    expect(container.querySelector('[data-slot="calendar-heatmap"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="calendar-heatmap-cell"]')).toHaveLength(31)
    expect(screen.getByText("December 2026")).toBeTruthy()
    expect(screen.getAllByText("Mon").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole("button", { name: /Dec 10, 2026: 12 events - Launch day/ })).toBeTruthy()
    expect(screen.getByText(/16 EVENTS - 2\/31 ACTIVE/)).toBeTruthy()
  })

  it("updates readout on hover and reports selection", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<CalendarHeatmap month="2026-12-01" data={DATA} onCellHover={onHover} onCellSelect={onSelect} />)
    const cell = screen.getByRole("button", { name: /Dec 1, 2026: 4/ })
    fireEvent.mouseEnter(cell)
    expect(onHover).toHaveBeenCalledWith(DATA[0], 0)
    expect(screen.getByText(/Dec 1, 2026: 4/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith(DATA[0], 0)
    expect(cell.getAttribute("aria-pressed")).toBe("true")
    expect(cell.className).toContain("min-h-11")
    expect(cell.className).toContain("active:scale-95")
    expect(cell.className).toContain("focus-visible:ring-3")
  })

  it("living example hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders empty days as zero-valued cells", () => {
    render(<CalendarHeatmap month="2026-12-01" data={[]} />)
    expect(screen.getByRole("button", { name: /Dec 25, 2026: 0/ })).toBeTruthy()
  })
})
