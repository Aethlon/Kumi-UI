import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { GuidanceSlider } from "./guidance-slider"
import Example from "./examples/guidance-slider"

describe("GuidanceSlider", () => {
  it("renders readout and Low/High labels", () => {
    const { container } = render(<GuidanceSlider value={7.5} />)
    expect(screen.getByText("7.5")).toBeTruthy()
    expect(screen.getByText("Low")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(container.querySelector('[data-slot="slider-thumb"]')).toBeTruthy()
  })

  it("example shows the starting readout with no in-stage preset buttons", () => {
    render(<Example />)
    expect(screen.getAllByText(/7\.5/).length).toBeGreaterThan(0)
    expect(screen.queryByRole("button", { name: "20.0" })).toBeNull()
  })

  it("prints the behaviour band for the value and marks disabled state", () => {
    const { container } = render(<GuidanceSlider value={20} />)
    expect(screen.getByText(/Rigid/)).toBeTruthy()
    expect(container.querySelector(".bg-brand")).toBeTruthy()
    const { container: disabledBox } = render(<GuidanceSlider value={7.5} disabled />)
    expect(
      disabledBox.querySelector('[data-slot="guidance-slider"]')?.getAttribute("data-disabled"),
    ).toBe("true")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="guidance-slider"]')).toBeTruthy()
  })
})
