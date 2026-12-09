import { render, screen, fireEvent } from "@testing-library/react"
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

  it("example presets move the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "20.0" }))
    expect(screen.getAllByText(/20\.0/).length).toBeGreaterThan(0)
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="guidance-slider"]')).toBeTruthy()
  })
})
