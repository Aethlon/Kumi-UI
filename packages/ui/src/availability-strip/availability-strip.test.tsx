import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AvailabilityStrip } from "./availability-strip"
import type { AvailabilityStripDay } from "./availability-strip.types"

afterEach(cleanup)

const DAYS: AvailabilityStripDay[] = [
  { date: "2026-12-08", availability: 100 },
  { date: "2026-12-09", availability: 99.4 },
  { date: "2026-12-10", availability: 94.8, label: "Outage window" },
]

describe("AvailabilityStrip", () => {
  it("derives status from availability and shows average and low", () => {
    const { container } = render(<AvailabilityStrip days={DAYS} />)
    expect(container.querySelector('[data-slot="availability-strip"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="availability-strip-cell"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: /Dec 10, 2026: Unavailable: 94.80% available: Outage window/ })).toBeTruthy()
    expect(screen.getByText(/98\.07% AVG - LOW 94\.80%/)).toBeTruthy()
    expect(screen.getByText("Available")).toBeTruthy()
  })

  it("updates readout on hover and reports selection", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<AvailabilityStrip days={DAYS} onDayHover={onHover} onDaySelect={onSelect} />)
    const cell = screen.getByRole("button", { name: /Dec 8, 2026: Available/ })
    fireEvent.mouseEnter(cell)
    expect(onHover).toHaveBeenCalledWith(DAYS[0], 0)
    expect(screen.getByText(/Dec 8, 2026: Available: 100.00% available/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith(DAYS[0], 0)
  })

  it("explicit status wins and an empty availability renders no-data", () => {
    render(
      <AvailabilityStrip
        days={[
          { date: "2026-12-10", status: "available", availability: 10 },
          { date: "2026-12-11" },
        ]}
      />,
    )
    expect(screen.getByRole("button", { name: /Dec 10, 2026: Available/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Dec 11, 2026: No data/ })).toBeTruthy()
  })

  it("clears the hovered day back to the last day on mouse-out", () => {
    render(<AvailabilityStrip days={DAYS} />)
    const cell = screen.getByRole("button", { name: /Dec 8, 2026: Available/ })
    expect(cell.className).toContain("min-h-11")
    fireEvent.mouseEnter(cell)
    expect(screen.getByText(/Dec 8, 2026: Available: 100.00% available/)).toBeTruthy()
    fireEvent.mouseOut(cell)
    expect(screen.getByText(/Dec 10, 2026: Unavailable: 94.80% available/)).toBeTruthy()
  })
})
