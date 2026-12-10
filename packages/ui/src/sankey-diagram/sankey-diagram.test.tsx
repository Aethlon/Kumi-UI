import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SankeyDiagram } from "./sankey-diagram"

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
})
