import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AssigneeSelect } from "./assignee-select"

describe("AssigneeSelect", () => {
  it("renders the selected readout", () => {
    render(<AssigneeSelect label="Assignee" defaultValue="ava-chen" />)
    expect(screen.getByRole("combobox", { name: "Assignee" })).toBeTruthy()
    expect(screen.getByText(/AVA CHEN \/ ONLINE/)).toBeTruthy()
  })

  it("selects an option and reports its value", async () => {
    const onValueChange = vi.fn()
    render(<AssigneeSelect label="Assignee" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Assignee" }))
    const option = await screen.findByRole("option", { name: /Priya Nair/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("priya-nair")
  })

  it("shows the placeholder when nothing is selected", () => {
    render(<AssigneeSelect label="Assignee" placeholder="Pick one" />)
    expect(screen.getByText("Pick one")).toBeTruthy()
  })

  it("prints the presence word in the list and stages the readout on select", async () => {
    render(<AssigneeSelect label="Assignee" defaultValue="ava-chen" />)
    const readout = screen.getByText(/AVA CHEN \/ ONLINE/)
    expect(readout.className).toContain("s02-pop-in")
    expect(readout.querySelector(".bg-rx-emerald")).toBeTruthy()

    fireEvent.click(screen.getByRole("combobox", { name: "Assignee" }))
    const option = await screen.findByRole("option", { name: /Priya Nair/ })
    // Presence is never colour alone: the word is in the option for AT.
    expect(option.textContent).toContain("away")
    expect(option.className).toContain("data-highlighted:bg-accent")
    expect(option.className).toContain("data-highlighted:translate-x-0.5")
  })
})
