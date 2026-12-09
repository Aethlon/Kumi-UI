import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SamplerPicker } from "./sampler-picker"
import Example from "./examples/sampler-picker"

describe("SamplerPicker", () => {
  it("selects a sampler radio-card and reports it", () => {
    const onValueChange = vi.fn()
    render(<SamplerPicker onValueChange={onValueChange} />)
    const euler = screen.getByRole("radio", { name: "Euler" })
    fireEvent.click(euler)
    expect(onValueChange).toHaveBeenCalledWith("euler")
    expect(euler.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/Deterministic and quick/)).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sampler-picker"]')).toBeTruthy()
  })
})
