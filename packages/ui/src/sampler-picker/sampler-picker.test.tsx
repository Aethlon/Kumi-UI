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

  it("scales the radio dot in on selection instead of snapping it", () => {
    render(<SamplerPicker />)
    const dpm = screen.getByRole("radio", { name: "DPM++ 2M Karras" })
    const euler = screen.getByRole("radio", { name: "Euler" })

    expect(dpm.className).toContain("min-h-11")
    expect(dpm.querySelector("span.size-2")?.className).toContain("scale-100")
    expect(euler.querySelector("span.size-2")?.className).toContain("scale-0")

    fireEvent.click(euler)
    expect(euler.querySelector("span.size-2")?.className).toContain("scale-100")
    expect(dpm.querySelector("span.size-2")?.className).toContain("scale-0")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sampler-picker"]')).toBeTruthy()
  })
})
