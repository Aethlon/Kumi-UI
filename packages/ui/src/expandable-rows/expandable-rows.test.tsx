import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExpandableRows } from "./expandable-rows"
import type { ExpandableRowsColumn, ExpandableRowsRow } from "./expandable-rows.types"

const COLUMNS: ExpandableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExpandableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", uptime: "99.2%", detail: "Three zones nominal" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", uptime: "100.0%", detail: "Belt tension nominal" },
]

function renderExpanded(row: ExpandableRowsRow) {
  return <p>{String(row.detail)}</p>
}

describe("ExpandableRows", () => {
  it("renders rows collapsed by default", () => {
    render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} />)
    expect(screen.queryByText("Three zones nominal")).toBeNull()
    expect(screen.getByRole("button", { name: "Expand Reflow oven M2" }).getAttribute("aria-expanded")).toBe("false")
  })

  it("expands a sub-row via the chevron and reports the change", () => {
    const onExpandedChange = vi.fn()
    render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} onExpandedChange={onExpandedChange} />)
    const toggle = screen.getByRole("button", { name: "Expand Reflow oven M2" })
    fireEvent.click(toggle)
    expect(screen.getByText("Three zones nominal")).toBeTruthy()
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(onExpandedChange).toHaveBeenCalledWith(["r1"], expect.objectContaining({ id: "r1" }), true)

    fireEvent.click(screen.getByRole("button", { name: "Collapse Reflow oven M2" }))
    expect(screen.queryByText("Three zones nominal")).toBeNull()
  })

  it("honours defaultExpandedIds", () => {
    render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} defaultExpandedIds={["r2"]} />)
    expect(screen.getByText("Belt tension nominal")).toBeTruthy()
  })
})
