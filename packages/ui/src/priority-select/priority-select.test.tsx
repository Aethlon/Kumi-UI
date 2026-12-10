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
})
