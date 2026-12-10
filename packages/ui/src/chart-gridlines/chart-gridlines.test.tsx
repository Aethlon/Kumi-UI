import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartGridlines } from "./chart-gridlines"
import { chartGridlinesVariants } from "./chart-gridlines.variants"
import Example from "./examples/chart-gridlines"

describe("ChartGridlines", () => {
  it("renders the requested number of horizontal lines with labels", () => {
    const { container } = render(<ChartGridlines orientation="horizontal" count={3} labels={["800", "400", "200"]} />)
    expect(container.querySelectorAll('[data-gridline="horizontal"]').length).toBe(3)
    expect(screen.getByText("800")).toBeTruthy()
    expect(screen.getByText("200")).toBeTruthy()
  })

  it("renders vertical lines and both orientations", () => {
    const { container, rerender } = render(<ChartGridlines orientation="vertical" count={2} />)
    expect(container.querySelectorAll('[data-gridline="vertical"]').length).toBe(2)
    rerender(<ChartGridlines orientation="both" count={2} />)
    expect(container.querySelectorAll("[data-gridline]").length).toBe(4)
  })

  it("is decorative for assistive tech", () => {
    const { container } = render(<ChartGridlines />)
    expect(container.querySelector('[data-slot="chart-gridlines"]')?.getAttribute("aria-hidden")).toBe("true")
  })

  it("exposes variants", () => {
    expect(chartGridlinesVariants({ variant: "quiet" })).toContain("opacity-60")
  })

  it("example controls update orientation and count", () => {
    render(<Example />)
    expect(screen.getByText(/GRID \/ HORIZONTAL · 4 LINES/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "both" }))
    expect(screen.getByText(/GRID \/ BOTH/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Lines 4" }))
    expect(screen.getByText(/6 LINES/)).toBeTruthy()
  })
})
