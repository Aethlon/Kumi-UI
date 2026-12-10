import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { VennDiagram } from "./venn-diagram"

const SETS = [
  { label: "Search", value: 100 },
  { label: "Draft", value: 80 },
  { label: "Review", value: 60 },
]

describe("VennDiagram", () => {
  it("renders one circle point per set with region counts", () => {
    const { container } = render(
      <VennDiagram sets={SETS} title="Tool overlap" overlap={30} allOverlap={10} />,
    )
    expect(container.querySelector('[data-slot="venn-diagram"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(3)
    expect(screen.getByRole("img", { name: /Tool overlap Venn diagram/ })).toBeTruthy()
    expect(screen.getByText("Only Search: 50")).toBeTruthy()
    expect(screen.getByText("All three: 10")).toBeTruthy()
  })

  it("highlights a set on hover and on focus", () => {
    const { container } = render(
      <VennDiagram sets={SETS} title="Tool overlap" overlap={30} allOverlap={10} />,
    )
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[1])
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(screen.getByText(/Draft · 80/)).toBeTruthy()
    fireEvent.mouseLeave(points[1])
    fireEvent.focus(points[2])
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("renders two sets with derived overlap", () => {
    const { container } = render(
      <VennDiagram
        sets={[
          { label: "Alpha", value: 100 },
          { label: "Beta", value: 100 },
        ]}
        overlap={40}
      />,
    )
    expect(container.querySelectorAll("[data-point]").length).toBe(2)
    expect(screen.getByText("Both: 40")).toBeTruthy()
  })

  it("renders an empty state without points", () => {
    const { container } = render(<VennDiagram sets={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
