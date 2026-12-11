import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ColumnChart } from "./column-chart"
import Example from "./examples/column-chart"

const DATA = [
  { label: "Search", value: 128 },
  { label: "Summarise", value: 84 },
  { label: "Draft", value: 52 },
]

describe("ColumnChart", () => {
  it("renders one horizontal bar point per datum", () => {
    const { container } = render(<ColumnChart data={DATA} title="Tokens by task" />)
    expect(container.querySelector('[data-slot="column-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Tokens by task column chart/ })).toBeTruthy()
    expect(screen.getByText("Search: 128")).toBeTruthy()
  })

  it("highlights a row on hover and on focus", () => {
    const { container } = render(<ColumnChart data={DATA} title="Tokens by task" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[0])
    expect(container.querySelector('[data-slot="column-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
    expect(screen.getByText(/Search · 128/)).toBeTruthy()
    fireEvent.mouseLeave(points[0])
    fireEvent.focus(points[2])
    expect(container.querySelector('[data-slot="column-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<ColumnChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })

  it("staggers bar growth within a 240ms cap on mount", () => {
    const { container } = render(<ColumnChart data={DATA} title="Tokens by task" />)
    const bars = container.querySelectorAll("rect[width]") as NodeListOf<SVGRectElement>
    // The first rect per point is the transparent hit area; bar rects carry the delay.
    const delayed = Array.from(container.querySelectorAll<SVGRectElement>("rect[style]"))
    expect(delayed.length).toBe(DATA.length)
    expect(delayed[0].style.transitionDelay).toBe("0ms")
    expect(delayed[1].style.transitionDelay).toBe("30ms")
    expect(bars.length).toBeGreaterThan(0)
  })

  it("gives legend chips a 44px target and the example hands over on switch", () => {
    const { container } = render(<Example />)
    const chip = screen
      .getAllByRole("button", { name: /Search/ })
      .find((button) => (button.getAttribute("class") ?? "").includes("min-h-11"))
    expect(chip?.className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "By model" }))
    expect(container.querySelectorAll("[data-point]").length).toBe(3)
    expect(screen.getByText("Ember 1.1: 214")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute("data-autoplay", "handed-over")
  })
})
