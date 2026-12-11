import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UptimeStrip } from "./uptime-strip"
import type { UptimeStripDay } from "./uptime-strip.types"
import Example from "./examples/uptime-strip"

afterEach(cleanup)

const DAYS: UptimeStripDay[] = [
  { date: "2026-12-08", status: "up", uptime: 100 },
  { date: "2026-12-09", status: "down", uptime: 82.4, label: "INC-241" },
  { date: "2026-12-10", status: "degraded", uptime: 98.1 },
]

describe("UptimeStrip", () => {
  it("renders one labelled cell per day with title and computed average", () => {
    const { container } = render(<UptimeStrip days={DAYS} service="api" />)
    expect(container.querySelector('[data-slot="uptime-strip"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="uptime-strip-cell"]')).toHaveLength(3)
    expect(screen.getByText(/api/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /Dec 9, 2026: Down: 82.40% uptime: INC-241/ })).toBeTruthy()
    expect(screen.getByText(/93\.50% AVG UPTIME/)).toBeTruthy()
    expect(screen.getByText("Up")).toBeTruthy()
    expect(screen.getByText("Maintenance")).toBeTruthy()
  })

  it("updates the readout and fires callbacks on hover and select", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<UptimeStrip days={DAYS} onDayHover={onHover} onDaySelect={onSelect} />)
    const cell = screen.getByRole("button", { name: /Dec 8, 2026: Up/ })
    fireEvent.mouseEnter(cell)
    expect(onHover).toHaveBeenCalledWith(DAYS[0], 0)
    expect(screen.getByText(/Dec 8, 2026: Up: 100.00% uptime/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith(DAYS[0], 0)
    expect(cell.getAttribute("aria-pressed")).toBe("true")
  })

  it("gives day cells a 44px touch height and fades the strip in", () => {
    const { container } = render(<UptimeStrip days={DAYS} />)
    const cell = container.querySelector('[data-slot="uptime-strip-cell"]')
    expect(cell?.className).toContain("min-h-11")
    expect(cell?.className).toContain("active:scale-95")
    expect(container.querySelector(".s02-overlay-in")).toBeTruthy()
  })

  it("example renders the living strip with its readout", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="uptime-strip"]')).toBeTruthy()
    /* jsdom setup reports reduced motion, so the example renders static. */
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Hover a day")).toBeTruthy()
  })

  it("renders a default 90-day sample and can hide the legend", () => {
    const { container } = render(<UptimeStrip endDate="2026-12-10" showLegend={false} />)
    expect(container.querySelectorAll('[data-slot="uptime-strip-cell"]')).toHaveLength(90)
    expect(screen.queryByText("Maintenance")).toBeNull()
  })
})
