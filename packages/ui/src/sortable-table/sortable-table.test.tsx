import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SortableTable } from "./sortable-table"
import type { SortableTableColumn, SortableTableRow } from "./sortable-table.types"

const COLUMNS: SortableTableColumn[] = [
  { key: "name", label: "Name", sortable: true },
  { key: "uptime", label: "Uptime", kind: "number", align: "right", sortable: true },
  { key: "status", label: "Status", kind: "status" },
]

const ROWS: SortableTableRow[] = [
  { id: "r1", name: "Reflow oven M2", uptime: "99.2%", status: "Live" },
  { id: "r2", name: "Conveyor belt 4", uptime: "100.0%", status: "Live" },
  { id: "r3", name: "Lathe spindle", uptime: "87.4%", status: "Paused" },
]

function bodyNames(container: HTMLElement) {
  return [...container.querySelectorAll("tbody tr")].map((tr) => tr.textContent ?? "")
}

describe("SortableTable", () => {
  it("renders rows in input order with aria-sort none initially", () => {
    const { container } = render(<SortableTable columns={COLUMNS} rows={ROWS} />)
    expect(bodyNames(container)[0]).toContain("Reflow oven M2")
    const head = screen.getByRole("columnheader", { name: /Name/ })
    expect(head.getAttribute("aria-sort")).toBe("none")
  })

  it("sorts ascending then descending on repeated header clicks", () => {
    const onSortChange = vi.fn()
    const { container } = render(<SortableTable columns={COLUMNS} rows={ROWS} onSortChange={onSortChange} />)
    const button = screen.getByRole("button", { name: "Sort by Name" })
    fireEvent.click(button)
    expect(screen.getByRole("columnheader", { name: /Name/ }).getAttribute("aria-sort")).toBe("ascending")
    expect(bodyNames(container)[0]).toContain("Conveyor belt 4")
    expect(onSortChange).toHaveBeenLastCalledWith("name", "asc")

    fireEvent.click(button)
    expect(screen.getByRole("columnheader", { name: /Name/ }).getAttribute("aria-sort")).toBe("descending")
    expect(bodyNames(container)[0]).toContain("Reflow oven M2")
    expect(onSortChange).toHaveBeenLastCalledWith("name", "desc")
  })

  it("leaves non-sortable columns without a sort button", () => {
    render(<SortableTable columns={COLUMNS} rows={ROWS} />)
    expect(screen.queryByRole("button", { name: "Sort by Status" })).toBeNull()
  })
})
