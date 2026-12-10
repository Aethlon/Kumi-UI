import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GroupedTable } from "./grouped-table"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
]
const GROUPS = [
  {
    id: "hall-a",
    label: "Hall A",
    meta: "2 devices",
    rows: [
      { id: "r1", values: { name: "Reflow oven M2", status: "Online" } },
      { id: "r2", values: { name: "Press station 9", status: "Standby" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    rows: [{ id: "r3", values: { name: "Lathe spindle S2", status: "Online" } }],
  },
]

describe("GroupedTable", () => {
  it("renders group headers with counts and rows", () => {
    render(<GroupedTable columns={COLUMNS} groups={GROUPS} />)
    expect(screen.getByText("Hall A")).toBeTruthy()
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText("2 devices")).toBeTruthy()
    expect(screen.getAllByRole("row").length).toBeGreaterThan(3)
  })

  it("collapses and expands a group, reporting the change", () => {
    const onCollapsedChange = vi.fn()
    render(<GroupedTable columns={COLUMNS} groups={GROUPS} onCollapsedChange={onCollapsedChange} />)
    const toggle = screen.getByRole("button", { name: "Collapse Hall A" })
    fireEvent.click(toggle)
    expect(screen.queryByText("Reflow oven M2")).toBeNull()
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(onCollapsedChange).toHaveBeenCalledWith(["hall-a"])
    fireEvent.click(screen.getByRole("button", { name: "Expand Hall A" }))
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
  })

  it("renders the empty state in a data-slot wrapper", () => {
    const { container } = render(<GroupedTable columns={COLUMNS} groups={[]} />)
    expect(screen.getByText("No groups.")).toBeTruthy()
    expect(container.querySelector('[data-slot="grouped-table"]')).toBeTruthy()
  })
})
