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
})
