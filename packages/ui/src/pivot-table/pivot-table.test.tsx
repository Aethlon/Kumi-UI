import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PivotTable } from "./pivot-table"
import type { PivotGroupDef } from "./pivot-table.types"
import Example from "./examples/pivot-table"

const GROUPS: PivotGroupDef[] = [
  {
    label: "North America",
    rows: [
      { label: "Enterprise", values: [10, 20, null] },
      { label: "SMB", values: [5, 5, 5] },
    ],
  },
]

afterEach(cleanup)

describe("PivotTable", () => {
  it("renders group headers, row totals and the grand-total footer", () => {
    render(<PivotTable label="Revenue" columns={["Q1", "Q2", "Q3"]} groups={GROUPS} />)
    expect(screen.getByText("2 rows / 1 group")).toBeTruthy()
    expect(screen.getByText("North America")).toBeTruthy()
    // Enterprise row total 30, group badge total 45, grand total row cells 15 / 25 / 5 / 45.
    expect(screen.getAllByText("30").length).toBeGreaterThan(0)
    expect(screen.getAllByText("45").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: "North America, Enterprise, Q3, no data" })).toBeTruthy()
  })

  it("selects a cell and reports group, row, column and value", () => {
    const onCellSelect = vi.fn()
    render(
      <PivotTable label="Revenue" columns={["Q1", "Q2", "Q3"]} groups={GROUPS} onCellSelect={onCellSelect} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "North America, SMB, Q2, 5" }))
    expect(onCellSelect).toHaveBeenCalledWith({
      groupLabel: "North America",
      rowLabel: "SMB",
      columnIndex: 1,
      columnLabel: "Q2",
      value: 5,
    })
    expect(screen.getByRole("status").textContent).toContain("North America / SMB / Q2")
    expect(screen.getByRole("status").className).toContain("s02-pop-in")
  })

  it("renders an empty state", () => {
    render(<PivotTable label="Revenue" columns={["Q1"]} groups={[]} />)
    expect(screen.getByText("No pivot data yet.")).toBeTruthy()
  })

  it("gives value cells a 44px target", () => {
    render(<PivotTable label="Revenue" columns={["Q1"]} groups={GROUPS} />)
    expect(screen.getByRole("button", { name: "North America, Enterprise, Q1, 10" }).className).toContain("min-h-11")
  })

  it("renders its living example and hands over on first interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Revenue by region and segment ($k)")).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("Revenue by region and segment ($k)")).toBeTruthy()
  })
})
