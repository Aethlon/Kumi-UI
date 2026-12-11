import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReportTable } from "./report-table"
import Example from "./examples/report-table"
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

  it("reports the row count and tones status dots while keeping the printed word", () => {
    const statusColumns: ReportTableColumn[] = [
      { key: "name", label: "Name" },
      { key: "status", label: "Status", kind: "status" },
    ]
    const { container } = render(
      <ReportTable
        title="Relay uptime report"
        columns={statusColumns}
        rows={[
          { id: "r1", name: "Reflow oven M2", status: "Live" },
          { id: "r2", name: "Lathe spindle", status: "Paused" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="report-table"]')?.getAttribute("data-row-count")).toBe("2")
    const dots = container.querySelectorAll("[data-status-dot]")
    expect(dots.length).toBe(2)
    expect(dots[0]?.getAttribute("class")).toContain("bg-rx-emerald")
    expect(dots[1]?.getAttribute("class")).toContain("bg-rx-amber")
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("All relays, last 24 hours")).toBeTruthy()
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
