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

  it("applies the selected preset and shows an applied badge", () => {
    const onPresetApply = vi.fn()
    render(<PresetPicker onPresetApply={onPresetApply} />)
    fireEvent.click(screen.getByRole("radio", { name: /vivid/i }))
    fireEvent.click(screen.getByRole("button", { name: /apply preset/i }))
    expect(onPresetApply).toHaveBeenCalledWith(expect.objectContaining({ id: "vivid" }))
    expect(screen.getAllByText("applied").length).toBeGreaterThan(0)
  })
})
