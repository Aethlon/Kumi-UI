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

  it("is decorative for assistive tech and exposes its variant state", () => {
    const { container } = render(<ChartGridlines variant="dashed" />)
    const grid = container.querySelector('[data-slot="chart-gridlines"]')
    expect(grid?.getAttribute("aria-hidden")).toBe("true")
    expect(grid?.getAttribute("data-variant")).toBe("dashed")
    expect(grid?.getAttribute("data-orientation")).toBe("horizontal")
  })

  it("lines stagger in on mount with a capped delay", () => {
    const { container } = render(<ChartGridlines orientation="both" count={10} />)
    const lines = container.querySelectorAll("[data-gridline]")
    expect(lines.length).toBe(20)
    const lastVertical = container.querySelectorAll('[data-gridline="vertical"]')[9]
    expect((lastVertical as HTMLElement | undefined)?.style.animationDelay).toBe("240ms")
  })

  it("exposes variants", () => {
    expect(chartGridlinesVariants({ variant: "quiet" })).toContain("opacity-60")
  })

  it("living example starts horizontal and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/GRID \/ HORIZONTAL · 4 LINES/)).toBeTruthy()
    expect(screen.getByText(/SOLID/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
