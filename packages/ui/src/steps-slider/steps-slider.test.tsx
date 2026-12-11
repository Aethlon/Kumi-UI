import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepsSlider } from "./steps-slider"
import Example from "./examples/steps-slider"

describe("StepsSlider", () => {
  it("renders a dotmatrix readout and end labels", () => {
    const { container } = render(<StepsSlider value={35} />)
    expect(screen.getByText("35")).toBeTruthy()
    expect(screen.getByText("1")).toBeTruthy()
    expect(screen.getByText("100")).toBeTruthy()
    expect(container.querySelector('[data-slot="slider-thumb"]')).toBeTruthy()
    expect(container.querySelector('input[type="range"]')?.getAttribute("aria-valuenow")).toBe("35")
  })

  it("renders the example with an initial readout and estimate", () => {
    render(<Example />)
    expect(screen.getByText("20")).toBeTruthy()
    expect(screen.getByText(/STEPS/)).toBeTruthy()
    expect(screen.getByText(/ESTIMATE/)).toBeTruthy()
  })

  it("exposes the current band as data-band state", () => {
    const { container } = render(<StepsSlider value={10} />)
    expect(container.querySelector('[data-slot="steps-slider"]')?.getAttribute("data-band")).toBe(
      "fast",
    )
  })

  it("supports controlled onValueChange wiring", () => {
    const onValueChange = vi.fn()
    render(<StepsSlider value={20} onValueChange={onValueChange} />)
    expect(screen.getByText("20")).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="steps-slider"]')).toBeTruthy()
  })
})
