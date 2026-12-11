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

  it("ticks stagger in on mount with a capped delay", () => {
    const { container } = render(<ChartAxis orientation="x" min={0} max={100} tickCount={12} />)
    const ticks = container.querySelectorAll("[data-axis-tick]")
    expect(ticks.length).toBe(12)
    expect((ticks[11] as HTMLElement | undefined)?.style.animationDelay).toBe("240ms")
    expect(ticks[0]?.getAttribute("class")).toContain("motion-reduce:[animation:none]")
  })

  it("living example starts on the x axis and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/AXIS \/ X · TICKS 5/)).toBeTruthy()
    expect(container.querySelector('[data-orientation="x"]')).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
