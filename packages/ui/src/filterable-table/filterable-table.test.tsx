import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FilterableTable } from "./filterable-table"
import type { FilterableTableColumn, FilterableTableRow } from "./filterable-table.types"
import Example from "./examples/filterable-table"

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

  it("restages the row count with a pop when filtering changes it", () => {
    render(<FilterableTable columns={COLUMNS} rows={ROWS} />)
    fireEvent.change(screen.getByLabelText("Filter rows"), { target: { value: "oven" } })
    const count = screen.getByText("01 of 03 rows")
    expect(count.className).toContain("s02-pop-in")
    const clear = screen.getByRole("button", { name: "Clear filter" })
    expect(clear.className).toContain("s02-pop-in")
  })

  it("marks status cells with a reactive dot beside the printed word", () => {
    const { container } = render(<FilterableTable columns={COLUMNS} rows={ROWS} />)
    expect(screen.getAllByText("Live").length).toBeGreaterThan(0)
    expect(container.querySelectorAll('span[class*="bg-rx-emerald"]').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('span[class*="bg-rx-amber"]').length).toBeGreaterThan(0)
  })

  it("example autoplay hands over permanently on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    expect(screen.getByText("05 of 05 rows")).toBeTruthy()
    fireEvent.pointerDown(screen.getByLabelText("Filter rows"))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
