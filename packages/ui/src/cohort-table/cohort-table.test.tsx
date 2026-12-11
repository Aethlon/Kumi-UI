import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CohortTable } from "./cohort-table"
import type { CohortRow } from "./cohort-table.types"
import Example from "./examples/cohort-table"

const ROWS: CohortRow[] = [
  { id: "jan", label: "Jan 2026", size: 1000, values: [100, 62, null] },
  { id: "feb", label: "Feb 2026", size: 1200, values: [100, 70, 55] },
]

afterEach(cleanup)

describe("CohortTable", () => {
  it("renders cohort sizes, retention cells and unobserved dashes", () => {
    render(<CohortTable label="Retention" rows={ROWS} periods={["W0", "W1", "W2"]} />)
    expect(screen.getByText("2 cohorts")).toBeTruthy()
    expect(screen.getByText("1,000")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Jan 2026 cohort, W2, not yet observed" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Feb 2026 cohort, W1, 70% retained" })).toBeTruthy()
  })

  it("selects a cell and reports it", () => {
    const onCellSelect = vi.fn()
    render(
      <CohortTable
        label="Retention"
        rows={ROWS}
        periods={["W0", "W1", "W2"]}
        onCellSelect={onCellSelect}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Feb 2026 cohort, W2, 55% retained" }))
    expect(onCellSelect).toHaveBeenCalledWith({
      rowId: "feb",
      rowLabel: "Feb 2026",
      periodIndex: 2,
      periodLabel: "W2",
      value: 55,
    })
    expect(screen.getByRole("status").textContent).toContain("55%")
  })

  it("renders an empty state", () => {
    render(<CohortTable label="Retention" rows={[]} />)
    expect(screen.getByText("No cohort data yet.")).toBeTruthy()
  })

  it("renders its interactive example and switches metric", () => {
    render(<Example />)
    expect(screen.getByText("Weekly retention by signup cohort")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Users retained" }))
    expect(screen.getByRole("button", { name: "Jan 2026 cohort, Week 1, 1,141 retained" })).toBeTruthy()
  })

  it("marks the selected cell and stages the status readout in", () => {
    const { container } = render(
      <CohortTable label="Retention" rows={ROWS} periods={["W0", "W1", "W2"]} />,
    )
    const reveal = container.querySelector('[data-slot="cohort-table-status-reveal"]')
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    const cell = screen.getByRole("button", { name: "Feb 2026 cohort, W2, 55% retained" })
    expect(cell.className).toContain("min-h-11")
    fireEvent.click(cell)
    expect(cell).toHaveAttribute("data-selected", "true")
    expect(cell).toHaveAttribute("aria-pressed", "true")
    expect(reveal?.className).toContain("grid-rows-[1fr]")
  })
})
