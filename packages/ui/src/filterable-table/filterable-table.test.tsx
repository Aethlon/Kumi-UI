import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FilterableTable } from "./filterable-table"
import type { FilterableTableColumn, FilterableTableRow } from "./filterable-table.types"

const COLUMNS: FilterableTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
]

const ROWS: FilterableTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused" },
]

describe("FilterableTable", () => {
  it("renders every row initially", () => {
    render(<FilterableTable columns={COLUMNS} rows={ROWS} />)
    expect(screen.getByText("03 of 03 rows")).toBeTruthy()
    expect(screen.getByText("Lathe spindle")).toBeTruthy()
  })

  it("filters rows as the user types and reports the query", () => {
    const onQueryChange = vi.fn()
    render(<FilterableTable columns={COLUMNS} rows={ROWS} onQueryChange={onQueryChange} />)
    fireEvent.change(screen.getByLabelText("Filter rows"), { target: { value: "oven" } })
    expect(screen.getByText("01 of 03 rows")).toBeTruthy()
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.queryByText("Lathe spindle")).toBeNull()
    expect(onQueryChange).toHaveBeenLastCalledWith("oven")
  })

  it("matches case-insensitively and clears back to all rows", () => {
    render(<FilterableTable columns={COLUMNS} rows={ROWS} />)
    const input = screen.getByLabelText("Filter rows")
    fireEvent.change(input, { target: { value: "CONVEYOR" } })
    expect(screen.getByText("01 of 03 rows")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Clear filter" }))
    expect(screen.getByText("03 of 03 rows")).toBeTruthy()
  })

  it("shows the empty message when nothing matches", () => {
    render(<FilterableTable columns={COLUMNS} rows={ROWS} />)
    fireEvent.change(screen.getByLabelText("Filter rows"), { target: { value: "zzz" } })
    expect(screen.getByText("No rows match your filter.")).toBeTruthy()
    expect(screen.getByText("00 of 03 rows")).toBeTruthy()
  })
})
