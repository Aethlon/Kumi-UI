import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ModelPickerGen } from "./model-picker-gen"
import Example from "./examples/model-picker-gen"

describe("ModelPickerGen", () => {
  it("shows dotmatrix size/VRAM meta and selects a model", () => {
    const onValueChange = vi.fn()
    render(<ModelPickerGen onValueChange={onValueChange} />)
    expect(screen.getAllByText(/6\.5 GB · 8 GB VRAM/).length).toBeGreaterThan(0)
    const flux = screen.getByRole("radio", { name: /FLUX\.1 schnell/ })
    fireEvent.click(flux)
    expect(onValueChange).toHaveBeenCalledWith("flux-schnell")
    expect(flux.getAttribute("aria-checked")).toBe("true")
  })

  it("flags models over the VRAM budget", () => {
    render(<ModelPickerGen vramBudgetGb={8} />)
    expect(screen.getAllByText(/EXCEEDS 8 GB BUDGET/).length).toBeGreaterThan(0)
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="model-picker-gen"]')).toBeTruthy()
  })

  it("keeps 44px option targets and selects from the example", () => {
    render(<Example />)
    const flux = screen.getByRole("radio", { name: /FLUX\.1 schnell/ })
    expect(flux.className).toContain("min-h-11")

    fireEvent.click(flux)
    expect(flux.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/Model · flux-schnell/)).toBeTruthy()
  })
})
