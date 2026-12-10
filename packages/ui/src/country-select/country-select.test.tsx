import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CountrySelect } from "./country-select"

describe("CountrySelect", () => {
  it("renders the selected readout", () => {
    render(<CountrySelect label="Country" defaultValue="IN" />)
    expect(screen.getByRole("combobox", { name: "Country" })).toBeTruthy()
    expect(screen.getByText(/\+91/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<CountrySelect label="Country" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Country" }))
    const option = await screen.findByRole("option", { name: /Japan/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("JP")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<CountrySelect label="Country" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })
})
