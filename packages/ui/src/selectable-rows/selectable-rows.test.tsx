import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SelectableRows } from "./selectable-rows"
import type { SelectableRowsColumn, SelectableRowsRow } from "./selectable-rows.types"

const COLUMNS: SelectableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
]

const ROWS: SelectableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle" },
]

describe("SelectableRows", () => {
  it("toggles a row and updates the count", () => {
    const onSelectionChange = vi.fn()
    render(<SelectableRows columns={COLUMNS} rows={ROWS} onSelectionChange={onSelectionChange} />)
    expect(screen.getByText("00 selected")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Reflow oven M2" }))
    expect(screen.getByText("01 selected")).toBeTruthy()
    expect(onSelectionChange).toHaveBeenLastCalledWith(["r1"], expect.objectContaining({ id: "r1" }))
  })

  it("selects all from the header and clears from the toolbar", () => {
    render(<SelectableRows columns={COLUMNS} rows={ROWS} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Select all rows" }))
    expect(screen.getByText("03 selected")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }))
    expect(screen.getByText("00 selected")).toBeTruthy()
  })

  it("respects defaultSelectedIds", () => {
    render(<SelectableRows columns={COLUMNS} rows={ROWS} defaultSelectedIds={["r2"]} />)
    expect(screen.getByText("01 selected")).toBeTruthy()
    expect(screen.getByRole("checkbox", { name: "Select Conveyor belt 4" }).getAttribute("aria-checked")).toBe("true")
  })
})
