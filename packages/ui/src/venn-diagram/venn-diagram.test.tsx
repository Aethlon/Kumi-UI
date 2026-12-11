import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VennDiagram } from "./venn-diagram"
import Example from "./examples/venn-diagram"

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

  it("toggles highlight from the keyboard", () => {
    const { container } = render(
      <VennDiagram sets={SETS} title="Tool overlap" overlap={30} allOverlap={10} />,
    )
    const points = container.querySelectorAll("[data-point]")
    fireEvent.keyDown(points[0], { key: "Enter" })
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBe("0")
    fireEvent.keyDown(points[0], { key: " " })
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBeNull()
  })

  it("reflects a controlled highlighted index without internal drift", () => {
    const onHighlightedChange = vi.fn()
    const { container } = render(
      <VennDiagram
        sets={SETS}
        title="Tool overlap"
        highlightedIndex={2}
        onHighlightedChange={onHighlightedChange}
      />,
    )
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBe("2")
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[0])
    // Controlled: hover reports via callback, the shown index stays 2.
    expect(onHighlightedChange).toHaveBeenCalledWith(0)
    expect(container.querySelector('[data-slot="venn-diagram"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("gives legend targets a 44px eased press state and animates circles in once", () => {
    const { container } = render(<VennDiagram sets={SETS} title="Tool overlap" />)
    const legend = screen.getByRole("button", { name: /Search100/ })
    expect(legend.className).toContain("min-h-11")
    expect(legend.className).toContain("active:scale-[0.98]")
    expect(legend.className).toContain("ease-[var(--ease-snappy)]")
    const circle = container.querySelector("circle")
    expect(circle?.className.baseVal ?? "").toContain("s02-item-in")
  })

  it("hands the living example over on first press", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: /Draft80/ }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<VennDiagram sets={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
