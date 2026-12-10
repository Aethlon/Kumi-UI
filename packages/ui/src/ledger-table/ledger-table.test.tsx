import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LedgerTable } from "./ledger-table"

describe("LedgerTable", () => {
  it("computes running balances and totals from the opening balance", () => {
    render(
      <LedgerTable
        openingBalance={100}
        entries={[
          { id: "a", date: "2026-12-01", description: "Opening transfer", credit: 50 },
          { id: "b", date: "2026-12-02", description: "Supplier payout", debit: 20 },
        ]}
      />,
    )
    expect(screen.getAllByText("$150.00").length).toBeGreaterThan(0)
    expect(screen.getAllByText("$130.00").length).toBeGreaterThan(0)
    expect(screen.getByText("Totals")).toBeTruthy()
    expect(screen.getByText(/Opening \$100\.00/)).toBeTruthy()
  })

  it("renders the empty state without a footer", () => {
    const { container } = render(<LedgerTable entries={[]} />)
    expect(screen.getByText("No entries.")).toBeTruthy()
    expect(container.querySelector('[data-slot="ledger-table"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="table-footer"]')).toBeNull()
  })
})
