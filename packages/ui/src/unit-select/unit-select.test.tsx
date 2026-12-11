import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UnitSelect } from "./unit-select"

describe("UnitSelect", () => {
  it("renders the selected readout", () => {
    render(<UnitSelect label="Unit" defaultValue="kg" />)
    expect(screen.getByRole("combobox", { name: "Unit" })).toBeTruthy()
    expect(screen.getByText(/kg \/ MASS/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<UnitSelect label="Unit" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Unit" }))
    const option = await screen.findByRole("option", { name: /Kilogram/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("kg")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<UnitSelect label="Unit" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })
})

describe("UnitSelect readout motion", () => {
  it("pops the symbol readout on value change and announces it politely", () => {
    const { container, rerender } = render(<UnitSelect label="Unit" value="kg" />)
    const root = () => container.querySelector('[data-slot="unit-select"]')
    expect(root()?.getAttribute("data-value")).toBe("kg")
    const readout = () => container.querySelector('[data-slot="unit-select-readout"]')
    expect(readout()?.getAttribute("data-value")).toBe("kg")
    expect(readout()?.getAttribute("aria-live")).toBe("polite")
    expect(readout()?.textContent).toContain("kg / MASS")
    expect(readout()?.firstElementChild?.firstElementChild?.className).toContain("bg-brand")

    rerender(<UnitSelect label="Unit" value="m" />)
    expect(root()?.getAttribute("data-value")).toBe("m")
    expect(readout()?.getAttribute("data-value")).toBe("m")
    expect(readout()?.textContent).toContain("m / LENGTH")
    expect(readout()?.querySelector(".s02-pop-in")).toBeTruthy()
  })

  it("styles items with data-highlighted hover/focus", async () => {
    render(<UnitSelect label="Unit" />)
    fireEvent.click(screen.getByRole("combobox", { name: "Unit" }))
    const option = await screen.findByRole("option", { name: /Kilogram/ })
    expect(option.className).toContain("data-highlighted:bg-accent")
  })
})
