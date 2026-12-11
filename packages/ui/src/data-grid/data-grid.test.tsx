import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DataGrid } from "./data-grid"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
  { key: "code", label: "Code", editable: false },
]
const ROWS = [{ id: "r1", values: { name: "Reflow oven M2", status: "Online", code: "OVN-0042" } }]

describe("DataGrid", () => {
  it("renders cell values and keeps non-editable cells static", () => {
    render(<DataGrid columns={COLUMNS} rows={ROWS} />)
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Edit Code for row r1" })).toBeNull()
  })

  it("commits a clicked cell edit on Enter and calls onChange", () => {
    const onChange = vi.fn()
    render(<DataGrid columns={COLUMNS} rows={ROWS} onChange={onChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit Status for row r1" }))
    const input = screen.getByLabelText("Edit Status for row r1")
    fireEvent.change(input, { target: { value: "Standby" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onChange).toHaveBeenCalledWith([
      { id: "r1", values: { name: "Reflow oven M2", status: "Standby", code: "OVN-0042" } },
    ])
    expect(screen.getByText("Standby")).toBeTruthy()
  })

  it("reports selection through checkboxes", () => {
    const onSelectionChange = vi.fn()
    render(<DataGrid columns={COLUMNS} rows={ROWS} selectable onSelectionChange={onSelectionChange} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Select row r1" }))
    expect(onSelectionChange).toHaveBeenCalledWith(["r1"])
  })

  it("renders the empty state in a data-slot wrapper", () => {
    const { container } = render(<DataGrid columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="data-grid"]')).toBeTruthy()
  })

  it("gives editable cells a 44px touch target and marks the editing row", () => {
    const { container } = render(<DataGrid columns={COLUMNS} rows={ROWS} />)
    const button = screen.getByRole("button", { name: "Edit Status for row r1" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:bg-accent")
    fireEvent.click(button)
    expect(container.querySelector('[data-editing="true"]')).toBeTruthy()
    expect(screen.getByLabelText("Edit Status for row r1")).toBeTruthy()
  })
})
