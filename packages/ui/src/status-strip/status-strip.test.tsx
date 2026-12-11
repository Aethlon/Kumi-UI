import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { StatusStrip } from "./status-strip"
import type { StatusStripDay } from "./status-strip.types"

afterEach(cleanup)

const DAYS: StatusStripDay[] = [
  { date: "2026-12-08", status: "operational", incidents: 0 },
  { date: "2026-12-09", status: "outage", incidents: 3, label: "INC-902" },
  { date: "2026-12-10", status: "maintenance", incidents: 0 },
]

describe("StatusStrip", () => {
  it("renders cells with incidents in the titles and a summary", () => {
    const { container } = render(<StatusStrip days={DAYS} title="Status - api" />)
    expect(container.querySelector('[data-slot="status-strip"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="status-strip-cell"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: /Dec 9, 2026: Outage: 3 incidents: INC-902/ })).toBeTruthy()
    expect(screen.getByText(/33% OPERATIONAL - 3 INCIDENTS/)).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("updates readout on hover/focus and reports selection", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<StatusStrip days={DAYS} onDayHover={onHover} onDaySelect={onSelect} />)
    const cell = screen.getByRole("button", { name: /Dec 8, 2026: Operational/ })
    fireEvent.focus(cell)
    expect(onHover).toHaveBeenCalledWith(DAYS[0], 0)
    expect(screen.getByText(/Dec 8, 2026: Operational: 0 incidents/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith(DAYS[0], 0)
    expect(cell.getAttribute("aria-pressed")).toBe("true")
  })

  it("gives cells a 44px touch height, press feedback and internal scroll", () => {
    const { container } = render(<StatusStrip days={DAYS} />)
    const cell = container.querySelector('[data-slot="status-strip-cell"]')
    expect(cell?.className).toContain("min-h-11")
    expect(cell?.className).toContain("active:scale-[0.97]")
    expect(container.querySelector(".overflow-x-auto")).toBeTruthy()
  })

  it("renders a default 90-day sample", () => {
    const { container } = render(<StatusStrip endDate="2026-12-10" />)
    expect(container.querySelectorAll('[data-slot="status-strip-cell"]')).toHaveLength(90)
  })

  it("switches service from the living example and hands over the loop", async () => {
    const { default: Example } = await import("./examples/status-strip")
    const { container } = render(<Example />)
    expect(screen.getByText("Status - api")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "cdn" }))
    expect(screen.getByText("Status - cdn")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
