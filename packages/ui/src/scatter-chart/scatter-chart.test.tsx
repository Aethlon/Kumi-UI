import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScatterChart } from "./scatter-chart"
import Example from "./examples/scatter-chart"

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

  it("highlights a point from the keyboard and keeps legend targets at 44px", () => {
    const { container } = render(<ScatterChart data={DATA} title="Latency vs errors" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.keyDown(points[1] as Element, { key: " " })
    expect(container.querySelector('[data-slot="scatter-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
    const legendButton = container.querySelector('[aria-label="Scatter chart legend"] > button')
    expect(legendButton?.className).toContain("min-h-11")
    expect(legendButton?.className).toContain("active:scale-[0.98]")
    const svg = container.querySelector('[data-slot="scatter-chart-svg"]')
    expect(svg?.getAttribute("class")).toContain("duration-300")
    expect(svg?.getAttribute("class")).toContain("motion-reduce:opacity-100")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Latency vs errors")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
