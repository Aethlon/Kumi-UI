import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SummaryTable } from "./summary-table"
import { SummaryTableExample } from "./examples/summary-table"

const COLUMNS = [
  { key: "name", label: "Item" },
  { key: "amount", label: "Amount", align: "right" as const, format: "currency" as const },
  { key: "rate", label: "Rate", align: "right" as const, format: "percent" as const },
]

describe("SummaryTable", () => {
  it("formats numeric cells and sums the footer (averaging percents)", () => {
    render(
      <SummaryTable
        columns={COLUMNS}
        rows={[
          { id: "r1", values: { name: "Paste", amount: 108, rate: 10 } },
          { id: "r2", values: { name: "Screws", amount: 67.5, rate: 20 } },
        ]}
      />,
    )
    expect(screen.getByText("$108.00")).toBeTruthy()
    expect(screen.getAllByText("$175.50").length).toBeGreaterThan(0)
    expect(screen.getByText("15.0%")).toBeTruthy()
    expect(screen.getByText("Total")).toBeTruthy()
  })

  it("prefers explicit totals over computed sums", () => {
    render(
      <SummaryTable
        columns={COLUMNS}
        totals={{ amount: 200 }}
        totalLabel="Order total"
        rows={[{ id: "r1", values: { name: "Paste", amount: 108, rate: 10 } }]}
      />,
    )
    expect(screen.getByText("Order total")).toBeTruthy()
    expect(screen.getByText("$200.00")).toBeTruthy()
  })

  it("staggers body rows in on mount", () => {
    const { container } = render(
      <SummaryTable columns={COLUMNS} rows={[{ id: "r1", values: { name: "Paste", amount: 108, rate: 10 } }]} />,
    )
    expect(container.querySelector('[data-slot="table-body"]')?.className).toContain("s02-list-in")
  })

  it("moves the order total from the living example steppers", () => {
    render(<SummaryTableExample />)
    expect(screen.getByText("$367.50")).toBeTruthy()
    const increase = screen.getByRole("button", { name: "Increase quantity of Thermal paste · 10 g" })
    expect(increase.className).toContain("min-h-11")
    fireEvent.click(increase)
    expect(screen.getByText("$372.00")).toBeTruthy()
  })

  it("renders the empty state without a footer", () => {
    const { container } = render(<SummaryTable columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="summary-table"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="table-footer"]')).toBeNull()
  })
})
