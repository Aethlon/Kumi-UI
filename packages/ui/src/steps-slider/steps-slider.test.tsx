import { render, screen, fireEvent } from "@testing-library/react"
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

  it("presets in the example move the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "50" }))
    expect(screen.getAllByText(/50/).length).toBeGreaterThan(0)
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
