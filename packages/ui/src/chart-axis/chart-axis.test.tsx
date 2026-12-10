import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartAxis } from "./chart-axis"
import { chartAxisVariants } from "./chart-axis.variants"
import Example from "./examples/chart-axis"

describe("ChartAxis", () => {
  it("renders generated x ticks between min and max", () => {
    const { container } = render(<ChartAxis orientation="x" min={0} max={100} tickCount={5} />)
    const axis = container.querySelector('[data-slot="chart-axis"]')
    expect(axis?.getAttribute("data-orientation")).toBe("x")
    expect(screen.getByText("0")).toBeTruthy()
    expect(screen.getByText("50")).toBeTruthy()
    expect(screen.getByText("100")).toBeTruthy()
    expect(container.querySelectorAll("[data-axis-tick]").length).toBe(5)
  })

  it("renders explicit ticks with positions and formats values", () => {
    render(
      <ChartAxis
        orientation="y"
        ticks={[
          { label: "0", position: 0 },
          { label: "1k", position: 100 },
        ]}
        label="Runs axis"
      />,
    )
    expect(screen.getByRole("img", { name: "Runs axis" })).toBeTruthy()
    expect(screen.getByText("1k")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chartAxisVariants({ size: "lg" })).toContain("h-11")
    expect(chartAxisVariants({ variant: "quiet" })).toContain("muted-foreground/70")
  })

  it("example orientation and tick controls update the axis", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/AXIS \/ X · TICKS 5/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Y axis" }))
    expect(screen.getByText(/AXIS \/ Y/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Ticks 5" }))
    expect(screen.getByText(/TICKS 7/)).toBeTruthy()
    expect(container.querySelector('[data-orientation="y"]')).toBeTruthy()
  })
})
