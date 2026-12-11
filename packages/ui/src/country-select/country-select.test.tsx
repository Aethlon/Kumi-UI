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

  it("stages the readout reveal with a sky dot beside the printed code and a 44px trigger", () => {
    const { container } = render(<CountrySelect label="Country" defaultValue="IN" />)
    const trigger = screen.getByRole("combobox", { name: "Country" })
    expect(trigger.className).toContain("min-h-11")
    const message = container.querySelector('[data-slot="country-select-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    const readout = container.querySelector('[data-slot="country-select-readout"]') as HTMLElement
    expect(readout.textContent).toContain("IN")
    expect(readout.innerHTML).toContain("bg-rx-sky")
  })

  it("collapses the readout region when nothing is selected", () => {
    const { container } = render(<CountrySelect label="Country" />)
    const message = container.querySelector('[data-slot="country-select-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBeNull()
    expect(message.className).toContain("[grid-template-rows:0fr]")
  })
})
