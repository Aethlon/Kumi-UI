import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScatterChart } from "./scatter-chart"

const DATA = [
  { label: "Alpha", x: 12, y: 30 },
  { label: "Beta", x: 28, y: 18 },
  { label: "Gamma", x: 45, y: 52 },
]

describe("ScatterChart", () => {
  it("renders one circle point per datum", () => {
    const { container } = render(<ScatterChart data={DATA} title="Latency vs errors" />)
    expect(container.querySelector('[data-slot="scatter-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Latency vs errors scatter chart/ })).toBeTruthy()
    expect(screen.getByText("Beta: x 28, y 18")).toBeTruthy()
  })

  it("highlights a point on hover and on focus", () => {
    const { container } = render(<ScatterChart data={DATA} title="Latency vs errors" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[2])
    expect(container.querySelector('[data-slot="scatter-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
    expect(screen.getByText(/Gamma · X 45 · Y 52/)).toBeTruthy()
    fireEvent.mouseLeave(points[2])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="scatter-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<ScatterChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
