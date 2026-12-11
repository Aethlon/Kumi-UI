import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EditableGrid } from "./editable-grid"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "zone", label: "Zone" },
  { key: "code", label: "Code", editable: false },
]
const ROWS = [{ id: "r1", values: { name: "Reflow oven M2", zone: "Hall A", code: "OVN-0042" } }]

describe("EditableGrid", () => {
  it("saves the edited row and shows the saved state", async () => {
    const onSave = vi.fn(async () => undefined)
    render(<EditableGrid columns={COLUMNS} rows={ROWS} onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit row r1" }))
    const input = screen.getByLabelText("Name for row r1")
    fireEvent.change(input, { target: { value: "Reflow oven M3" } })
    expect(screen.getByText("Unsaved")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Save/ }))
    expect(await screen.findByText("Saved")).toBeTruthy()
    expect(onSave).toHaveBeenCalledWith({
      id: "r1",
      values: { name: "Reflow oven M3", zone: "Hall A", code: "OVN-0042" },
    })
  })

  it("keeps editing and shows the error when save rejects", async () => {
    const onSave = vi.fn(async () => {
      throw new Error("Network unreachable")
    })
    render(<EditableGrid columns={COLUMNS} rows={ROWS} onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit row r1" }))
    fireEvent.click(screen.getByRole("button", { name: /Save/ }))
    expect(await screen.findByRole("alert")).toBeTruthy()
    expect(screen.getByText("Network unreachable")).toBeTruthy()
    expect(screen.getByLabelText("Name for row r1")).toBeTruthy()
  })

  it("cancels editing without calling onSave", () => {
    const onSave = vi.fn()
    render(<EditableGrid columns={COLUMNS} rows={ROWS} onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: "Edit row r1" }))
    fireEvent.change(screen.getByLabelText("Zone for row r1"), { target: { value: "Hall C" } })
    fireEvent.click(screen.getByRole("button", { name: /Cancel/ }))
    expect(screen.getByText("Hall A")).toBeTruthy()
    expect(onSave).not.toHaveBeenCalled()
  })

  it("marks the editing row and gives row actions a 44px target", () => {
    const { container } = render(<EditableGrid columns={COLUMNS} rows={ROWS} />)
    const edit = screen.getByRole("button", { name: "Edit row r1" })
    expect(edit.className).toContain("min-h-11")
    fireEvent.click(edit)
    expect(container.querySelector('[data-editing="true"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: /Save/ }).className).toContain("min-h-11")
  })

  it("renders the empty state in a data-slot wrapper", () => {
    const { container } = render(<EditableGrid columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="editable-grid"]')).toBeTruthy()
  })
})
