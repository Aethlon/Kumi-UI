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
