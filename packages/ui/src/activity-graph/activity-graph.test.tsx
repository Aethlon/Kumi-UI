import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ActivityGraph } from "./activity-graph"

afterEach(cleanup)

const DATA = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 71 },
  { label: "Wed", value: 55 },
]

describe("ActivityGraph", () => {
  it("renders a point button per datum with peak/average summary", () => {
    const { container } = render(<ActivityGraph data={DATA} unit="events" />)
    expect(container.querySelector('[data-slot="activity-graph"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="activity-graph-point"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: "Tue: 71 events" })).toBeTruthy()
    expect(screen.getByText(/PEAK 71/)).toBeTruthy()
    expect(screen.getByText(/MIN 42 - MAX 71/)).toBeTruthy()
  })

  it("updates readout on hover/focus and reports selection", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<ActivityGraph data={DATA} onPointHover={onHover} onPointSelect={onSelect} />)
    const point = screen.getByRole("button", { name: "Mon: 42" })
    fireEvent.mouseEnter(point)
    expect(onHover).toHaveBeenCalledWith(DATA[0], 0)
    expect(screen.getByText("Mon: 42")).toBeTruthy()
    fireEvent.click(point)
    expect(onSelect).toHaveBeenCalledWith(DATA[0], 0)
    expect(point.getAttribute("aria-pressed")).toBe("true")
  })

  it("accepts bare numbers and can hide the area fill", () => {
    const { container } = render(<ActivityGraph data={[1, 9, 4]} showArea={false} />)
    expect(container.querySelectorAll('[data-slot="activity-graph-point"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: "Day 2: 9" })).toBeTruthy()
    expect(container.querySelector("polygon")).toBeNull()
  })

  it("clears the hovered point on mouse-out back to the peak and uses 44px targets", () => {
    render(<ActivityGraph data={DATA} />)
    const point = screen.getByRole("button", { name: "Mon: 42" })
    expect(point.className).toContain("size-11")
    fireEvent.mouseEnter(point)
    expect(screen.getByText("Mon: 42")).toBeTruthy()
    fireEvent.mouseOut(point)
    expect(screen.getByText("Tue: 71")).toBeTruthy()
  })
})
