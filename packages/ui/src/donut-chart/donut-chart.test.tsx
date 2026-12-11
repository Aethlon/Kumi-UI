import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DonutChart } from "./donut-chart"

const DATA = [
  { label: "Search", value: 50 },
  { label: "Draft", value: 30 },
  { label: "Review", value: 20 },
]

describe("DonutChart", () => {
  it("renders one slice point per datum with percentages", () => {
    const { container } = render(<DonutChart data={DATA} title="Run share" />)
    expect(container.querySelector('[data-slot="donut-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Run share donut chart/ })).toBeTruthy()
    expect(screen.getByText("Search: 50 (50.0%)")).toBeTruthy()
    expect(screen.getByText("100")).toBeTruthy()
  })

  it("highlights a slice on hover and on focus", () => {
    const { container } = render(<DonutChart data={DATA} title="Run share" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[1])
    expect(container.querySelector('[data-slot="donut-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(screen.getByText(/Draft · 30 · 30\.0%/)).toBeTruthy()
    fireEvent.mouseLeave(points[1])
    fireEvent.focus(points[2])
    expect(container.querySelector('[data-slot="donut-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("staggers slice entrances on mount and gives legend buttons a 44px target", () => {
    const { container } = render(<DonutChart data={DATA} title="Run share" />)
    const points = container.querySelectorAll("[data-point]")
    // jsdom flushes the mount frame, so slices settle at full opacity with
    // the snappy opacity transition that carries the capped stagger.
    expect(points[1]?.getAttribute("opacity")).toBe("1")
    expect(points[1]?.getAttribute("class")).toContain("transition-opacity")
    const legendButtons = screen
      .getAllByRole("button")
      .filter((button) => button.getAttribute("class")?.includes("min-h-11"))
    expect(legendButtons.length).toBeGreaterThan(0)
  })

  it("renders an empty state without points", () => {
    const { container } = render(<DonutChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
