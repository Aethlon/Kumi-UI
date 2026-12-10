import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReportTable } from "./report-table"
import type { ReportTableColumn, ReportTableRow } from "./report-table.types"

const COLUMNS: ReportTableColumn[] = [
  { key: "name", label: "Name" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ReportTableRow[] = [
  { id: "r1", name: "Reflow oven M2", uptime: "99.2%" },
  { id: "r2", name: "Conveyor belt 4", uptime: "100.0%" },
]

describe("ReportTable", () => {
  it("renders the titled header, rows, and default footer", () => {
    render(
      <ReportTable
        title="Relay uptime report"
        subtitle="All relays, last 24 hours"
        generatedAt="10 Dec 2026, 08:42"
        columns={COLUMNS}
        rows={ROWS}
      />,
    )
    expect(screen.getByRole("heading", { name: "Relay uptime report" })).toBeTruthy()
    expect(screen.getByText("All relays, last 24 hours")).toBeTruthy()
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText(/Generated 10 Dec 2026, 08:42 - 02 rows/)).toBeTruthy()
  })

  it("renders a custom footer and summary", () => {
    render(
      <ReportTable
        title="Relay uptime report"
        columns={COLUMNS}
        rows={ROWS}
        summary="Fleet average stays above target."
        footer={<span>End of report</span>}
      />,
    )
    expect(screen.getByText("Fleet average stays above target.")).toBeTruthy()
    expect(screen.getByText("End of report")).toBeTruthy()
  })

  it("shows the empty message for no rows", () => {
    render(<ReportTable title="Empty report" columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows in this report.")).toBeTruthy()
  })
})
