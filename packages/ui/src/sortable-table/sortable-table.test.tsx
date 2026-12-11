import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SortableTable } from "./sortable-table"
import Example from "./examples/sortable-table"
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
    const root = container.querySelector('[data-slot="sortable-table"]')
    expect(root?.getAttribute("data-sort-key")).toBe("name")
    expect(root?.getAttribute("data-sort-direction")).toBe("desc")
    const chevron = container.querySelector("[data-sort-chevron]")
    expect(chevron?.getAttribute("class")).toContain("rotate-180")
    expect(chevron?.getAttribute("class")).toContain("duration-150")
  })

  it("keeps sortable headers at 44px with press feedback", () => {
    render(<SortableTable columns={COLUMNS} rows={ROWS} />)
    const button = screen.getByRole("button", { name: "Sort by Name" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("hover:bg-accent/60")
    expect(button.className).toContain("focus-visible:ring-3")
  })

  it("tones status dots while keeping the printed word", () => {
    const { container } = render(<SortableTable columns={COLUMNS} rows={ROWS} />)
    const dots = container.querySelectorAll("[data-status-dot]")
    expect(dots.length).toBe(3)
    expect(dots[0]?.getAttribute("class")).toContain("bg-rx-emerald")
    expect(dots[2]?.getAttribute("class")).toContain("bg-rx-amber")
    expect(screen.getAllByText("Live").length).toBeGreaterThan(0)
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Not sorted")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("button", { name: "Sort by Name" }))
    expect(screen.getByRole("columnheader", { name: /Name/ }).getAttribute("aria-sort")).toBe("ascending")
    expect(screen.getByText("Sorted by name ascending")).toBeTruthy()
  })

  it("leaves non-sortable columns without a sort button", () => {
    render(<SortableTable columns={COLUMNS} rows={ROWS} />)
    expect(screen.queryByRole("button", { name: "Sort by Status" })).toBeNull()
  })
})
