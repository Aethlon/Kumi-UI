import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PresetPicker } from "./preset-picker"

describe("PresetPicker", () => {
  it("renders presets as a radiogroup with settings summary", () => {
    render(<PresetPicker label="Choose a preset" />)
    expect(screen.getByText("Choose a preset")).toBeTruthy()
    expect(screen.getByRole("radiogroup", { name: "Choose a preset" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: /calm/i }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/tone=calm/)).toBeTruthy()
  })

  it("filters by category chip", () => {
    render(<PresetPicker />)
    fireEvent.click(screen.getByRole("button", { name: "Output" }))
    expect(screen.getByRole("radio", { name: /print/i })).toBeTruthy()
    expect(screen.queryByRole("radio", { name: /calm/i })).toBeNull()
  })

  it("reveals the settings summary inline for the selected preset", () => {
    const { container } = render(<PresetPicker />)
    const panel = container.querySelector('[data-slot="preset-picker-settings"]')
    expect(panel?.getAttribute("data-state")).toBe("open")
    expect(panel?.getAttribute("aria-hidden")).toBe("false")
    expect(panel?.className).toContain("[grid-template-rows:1fr]")
    expect(panel?.className).toContain("motion-reduce:transition-none")

    fireEvent.click(screen.getByRole("radio", { name: /print/i }))
    expect(screen.getByText("settings · Print")).toBeTruthy()
  })

  it("applies the selected preset and shows an applied badge", () => {
    const onPresetApply = vi.fn()
    render(<PresetPicker onPresetApply={onPresetApply} />)
    fireEvent.click(screen.getByRole("radio", { name: /vivid/i }))
    fireEvent.click(screen.getByRole("button", { name: /apply preset/i }))
    expect(onPresetApply).toHaveBeenCalledWith(expect.objectContaining({ id: "vivid" }))
    expect(screen.getAllByText("applied").length).toBeGreaterThan(0)
  })
})
