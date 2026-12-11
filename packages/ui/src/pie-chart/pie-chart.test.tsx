import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PieChart } from "./pie-chart"
import Example from "./examples/pie-chart"

const DATA = [
  { label: "Search", value: 50 },
  { label: "Draft", value: 30 },
  { label: "Review", value: 20 },
]

describe("PieChart", () => {
  it("renders one slice point per datum with percentages", () => {
    const { container } = render(<PieChart data={DATA} title="Run share" />)
    expect(container.querySelector('[data-slot="pie-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Run share pie chart/ })).toBeTruthy()
    expect(screen.getByText("Search: 50 (50.0%)")).toBeTruthy()
  })

  it("highlights a slice on hover and on focus", () => {
    const { container } = render(<PieChart data={DATA} title="Run share" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[1])
    expect(container.querySelector('[data-slot="pie-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(screen.getByText(/Draft · 30 · 30\.0%/)).toBeTruthy()
    fireEvent.mouseLeave(points[1])
    fireEvent.focus(points[2])
    expect(container.querySelector('[data-slot="pie-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("gives legend buttons a 44px target and a pressed highlight state", () => {
    const { container } = render(<PieChart data={DATA} title="Run share" />)
    const legend = container.querySelector('[aria-label="Pie chart legend"]') as HTMLElement
    const buttons = legend.querySelectorAll("button")
    expect(buttons[1]?.className).toContain("min-h-11")
    fireEvent.click(buttons[1])
    expect(buttons[1]?.getAttribute("aria-pressed")).toBe("true")
    expect(buttons[1]?.className).toContain("text-foreground")
    expect(container.querySelector('[data-slot="pie-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Run share")).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<PieChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
