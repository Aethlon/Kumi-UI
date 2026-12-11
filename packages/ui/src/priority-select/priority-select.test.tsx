import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PrioritySelect } from "./priority-select"

describe("PrioritySelect", () => {
  it("renders the selected readout", () => {
    render(<PrioritySelect label="Priority" defaultValue="high" />)
    expect(screen.getByRole("combobox", { name: "Priority" })).toBeTruthy()
    expect(screen.getByText(/P1 \/ HIGH/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<PrioritySelect label="Priority" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Priority" }))
    const option = await screen.findByRole("option", { name: /Urgent/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("urgent")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<PrioritySelect label="Priority" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })

  it("stages the readout closed when empty and open when selected", () => {
    const { container, rerender } = render(<PrioritySelect label="Priority" />)
    const reveal = container.querySelector('[data-slot="priority-select-readout-reveal"]')
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    expect(reveal?.className).toContain("opacity-0")
    expect(reveal?.getAttribute("aria-hidden")).toBe("true")

    rerender(<PrioritySelect label="Priority" value="low" />)
    expect(reveal?.className).toContain("grid-rows-[1fr]")
    expect(reveal?.className).toContain("opacity-100")
    expect(screen.getByText(/P3 \/ LOW/)).toBeTruthy()
  })

  it("falls back to a Priority accessible name and gives items 44px coarse targets", async () => {
    render(<PrioritySelect />)
    const trigger = screen.getByRole("combobox", { name: "Priority" })
    expect(trigger).toBeTruthy()
    fireEvent.click(trigger)
    const option = await screen.findByRole("option", { name: /High/ })
    expect(option.className).toContain("pointer-coarse:min-h-11")
    expect(option.className).toContain("data-highlighted:bg-accent")
    expect(option.getAttribute("data-tone")).toBe("amber")
  })
})
