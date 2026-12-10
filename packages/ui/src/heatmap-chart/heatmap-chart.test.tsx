import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HeatmapChart } from "./heatmap-chart"

const ROWS = [
  { label: "Mon", values: [3, 7, 12, 5] },
  { label: "Tue", values: [9, 4, 6, 14] },
  { label: "Wed", values: [2, 11, 8, 6] },
]
const COLUMNS = ["00:00", "06:00", "12:00", "18:00"]

describe("HeatmapChart", () => {
  it("renders one cell point per value", () => {
    const { container } = render(<HeatmapChart rows={ROWS} columns={COLUMNS} title="Runs by hour" />)
    expect(container.querySelector('[data-slot="heatmap-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(12)
    expect(screen.getByRole("img", { name: /Runs by hour heatmap chart/ })).toBeTruthy()
    expect(screen.getByText("Tue, 18:00: 14")).toBeTruthy()
  })

  it("highlights a cell on hover and on focus", () => {
    const { container } = render(<HeatmapChart rows={ROWS} columns={COLUMNS} title="Runs by hour" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[4])
    expect(container.querySelector('[data-slot="heatmap-chart"]')?.getAttribute("data-highlighted-index")).toBe("4")
    expect(screen.getByText(/Tue · 00:00 · 9/)).toBeTruthy()
    fireEvent.mouseLeave(points[4])
    fireEvent.focus(points[11])
    expect(container.querySelector('[data-slot="heatmap-chart"]')?.getAttribute("data-highlighted-index")).toBe("11")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<HeatmapChart rows={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
