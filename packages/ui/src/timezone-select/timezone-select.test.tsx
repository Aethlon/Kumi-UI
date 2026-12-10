import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TimezoneSelect } from "./timezone-select"

describe("TimezoneSelect", () => {
  it("renders the selected readout", () => {
    render(<TimezoneSelect label="Timezone" defaultValue="Asia/Tokyo" />)
    expect(screen.getByRole("combobox", { name: "Timezone" })).toBeTruthy()
    expect(screen.getByText(/UTC\+09:00/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<TimezoneSelect label="Timezone" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Timezone" }))
    const option = await screen.findByRole("option", { name: /Tokyo/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("Asia/Tokyo")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<TimezoneSelect label="Timezone" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })
})
