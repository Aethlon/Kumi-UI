import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SankeyDiagram } from "./sankey-diagram"
import Example from "./examples/sankey-diagram"

const LINKS = [
  { source: "Search", target: "Done", value: 40 },
  { source: "Search", target: "Review", value: 10 },
  { source: "Draft", target: "Done", value: 25 },
  { source: "Draft", target: "Review", value: 15 },
]

describe("SankeyDiagram", () => {
  it("renders one flow band point per link with node labels", () => {
    const { container } = render(<SankeyDiagram links={LINKS} title="Run flow" />)
    expect(container.querySelector('[data-slot="sankey-diagram"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(LINKS.length)
    expect(screen.getByRole("img", { name: /Run flow Sankey diagram/ })).toBeTruthy()
    expect(screen.getByText("Search to Done: 40")).toBeTruthy()
  })

  it("highlights a band on hover and on focus", () => {
    const { container } = render(<SankeyDiagram links={LINKS} title="Run flow" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[2])
    expect(container.querySelector('[data-slot="sankey-diagram"]')?.getAttribute("data-highlighted-index")).toBe("2")
    expect(screen.getByText(/Draft → Done · 25/)).toBeTruthy()
    fireEvent.mouseLeave(points[2])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="sankey-diagram"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<SankeyDiagram links={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })

  it("highlights a band from the keyboard and keeps legend targets at 44px", () => {
    const { container } = render(<SankeyDiagram links={LINKS} title="Run flow" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.keyDown(points[1] as Element, { key: "Enter" })
    expect(container.querySelector('[data-slot="sankey-diagram"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(points[1]?.getAttribute("data-highlighted")).toBe("true")
    const legendButton = container.querySelector('[aria-label="Sankey diagram legend"] > button')
    expect(legendButton?.className).toContain("min-h-11")
    expect(legendButton?.className).toContain("active:scale-[0.98]")
    const svg = container.querySelector('[data-slot="sankey-diagram-svg"]')
    expect(svg?.getAttribute("class")).toContain("duration-300")
    expect(svg?.getAttribute("class")).toContain("motion-reduce:transition-none")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Run flow")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
