import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DetailRows } from "./detail-rows"
import type { DetailRowsColumn, DetailRowsRow } from "./detail-rows.types"

const COLUMNS: DetailRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
]

const ROWS: DetailRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", note: "Zone 3 drift watch" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Paused", note: "Belt swap due Friday" },
]

function renderDetail(row: DetailRowsRow) {
  return <p>{String(row.note)}</p>
}

describe("DetailRows", () => {
  it("renders rows and an empty-detail prompt", () => {
    render(<DetailRows columns={COLUMNS} rows={ROWS} renderDetail={renderDetail} />)
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText("Select a row to see its detail.")).toBeTruthy()
  })

  it("shows the clicked row detail below the table", () => {
    const onRowSelect = vi.fn()
    render(<DetailRows columns={COLUMNS} rows={ROWS} renderDetail={renderDetail} onRowSelect={onRowSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Show details for Conveyor belt 4" }))
    expect(screen.getByText("Belt swap due Friday")).toBeTruthy()
    expect(screen.getAllByText("Conveyor belt 4").length).toBeGreaterThan(0)
    expect(onRowSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "r2" }), "r2")
  })

  it("also selects via row click and honours defaultSelectedId", () => {
    render(<DetailRows columns={COLUMNS} rows={ROWS} renderDetail={renderDetail} defaultSelectedId="r1" />)
    expect(screen.getByText("Zone 3 drift watch")).toBeTruthy()
    fireEvent.click(screen.getByText("Conveyor belt 4"))
    expect(screen.getByText("Belt swap due Friday")).toBeTruthy()
  })

  it("stages the detail reveal with grid-rows and a 44px Details target", () => {
    const { container } = render(<DetailRows columns={COLUMNS} rows={ROWS} renderDetail={renderDetail} />)
    const section = container.querySelector('[data-slot="detail-rows-detail"]')
    const reveal = container.querySelector('[data-slot="detail-rows-reveal"]')
    expect(section?.hasAttribute("data-open")).toBe(false)
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    const button = screen.getByRole("button", { name: "Show details for Conveyor belt 4" })
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(section?.getAttribute("data-open")).toBe("true")
    expect(reveal?.className).toContain("grid-rows-[1fr]")
  })

  it("renders the empty message for no rows", () => {
    render(<DetailRows columns={COLUMNS} rows={[]} renderDetail={renderDetail} />)
    expect(screen.getByText("No rows to show.")).toBeTruthy()
  })
})
