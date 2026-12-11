import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BubbleChart } from "./bubble-chart"
import Example from "./examples/bubble-chart"

const DATA = [
  { label: "Alpha", x: 12, y: 30, size: 40 },
  { label: "Beta", x: 28, y: 18, size: 90 },
  { label: "Gamma", x: 45, y: 52, size: 65 },
]

describe("BubbleChart", () => {
  it("renders one bubble point per datum sized by size", () => {
    const { container } = render(<BubbleChart data={DATA} title="Reach vs budget" />)
    expect(container.querySelector('[data-slot="bubble-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Reach vs budget bubble chart/ })).toBeTruthy()
    expect(screen.getByText(/Beta: x 28, y 18, size 90/)).toBeTruthy()
  })

  it("highlights a bubble on hover and on focus", () => {
    const { container } = render(<BubbleChart data={DATA} title="Reach vs budget" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[1])
    expect(container.querySelector('[data-slot="bubble-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(screen.getByText(/Beta · X 28 · Y 18 · SIZE 90/)).toBeTruthy()
    fireEvent.mouseLeave(points[1])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="bubble-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("activates a bubble from the keyboard and keeps legend targets at touch size", () => {
    const { container } = render(<BubbleChart data={DATA} title="Reach vs budget" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.keyDown(points[2], { key: "Enter" })
    expect(container.querySelector('[data-slot="bubble-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
    const legend = screen.getByRole("button", { name: /Gamma45, 52/ })
    expect(legend.className).toContain("min-h-11")
    expect(legend.className).toContain("active:scale-[0.98]")
    expect(legend.className).toContain("focus-visible:ring-3")
  })

  it("living example hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<BubbleChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
