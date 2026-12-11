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

describe("TimezoneSelect readout motion", () => {
  it("pops the offset readout on value change and announces it politely", () => {
    const { container, rerender } = render(<TimezoneSelect label="Timezone" value="Asia/Tokyo" />)
    const root = () => container.querySelector('[data-slot="timezone-select"]')
    expect(root()?.getAttribute("data-value")).toBe("Asia/Tokyo")
    const readout = () => container.querySelector('[data-slot="timezone-select-readout"]')
    expect(readout()?.getAttribute("data-value")).toBe("Asia/Tokyo")
    expect(readout()?.getAttribute("aria-live")).toBe("polite")
    expect(readout()?.textContent).toContain("UTC+09:00")
    expect(readout()?.firstElementChild?.firstElementChild?.className).toContain("bg-rx-emerald")

    rerender(<TimezoneSelect label="Timezone" value="America/New_York" />)
    expect(root()?.getAttribute("data-value")).toBe("America/New_York")
    expect(readout()?.getAttribute("data-value")).toBe("America/New_York")
    expect(readout()?.textContent).toContain("UTC-05:00")
    expect(readout()?.querySelector(".s02-pop-in")).toBeTruthy()
  })

  it("styles items with data-highlighted hover/focus", async () => {
    render(<TimezoneSelect label="Timezone" />)
    fireEvent.click(screen.getByRole("combobox", { name: "Timezone" }))
    const option = await screen.findByRole("option", { name: /Tokyo/ })
    expect(option.className).toContain("data-highlighted:bg-accent")
  })
})
