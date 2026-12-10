import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PropertiesTable } from "./properties-table"

const PROPERTIES = [
  { id: "name", label: "Display name", value: "Reflow oven M2" },
  { id: "code", label: "Asset code", value: "OVN-0042", editable: false },
]

describe("PropertiesTable", () => {
  it("renders values and only offers edit for editable rows", () => {
    render(<PropertiesTable properties={PROPERTIES} />)
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Edit Display name" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Edit Asset code" })).toBeNull()
  })

  it("commits an edited value on Enter and notifies the parent", () => {
    const onValueChange = vi.fn()
    render(<PropertiesTable properties={PROPERTIES} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit Display name" }))
    const input = screen.getByLabelText("Value for Display name")
    fireEvent.change(input, { target: { value: "Reflow oven M3" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(screen.getByText("Reflow oven M3")).toBeTruthy()
    expect(onValueChange).toHaveBeenCalledWith("name", "Reflow oven M3")
  })

  it("cancels editing with Escape", () => {
    render(<PropertiesTable properties={PROPERTIES} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit Display name" }))
    const input = screen.getByLabelText("Value for Display name")
    fireEvent.change(input, { target: { value: "Draft" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.queryByText("Draft")).toBeNull()
  })

  it("renders the empty state", () => {
    const { container } = render(<PropertiesTable />)
    expect(screen.getByText("No properties.")).toBeTruthy()
    expect(container.querySelector('[data-slot="properties-table"]')).toBeTruthy()
  })
})
