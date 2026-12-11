import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LedgerTable } from "./ledger-table"
import Example from "./examples/ledger-table"

describe("LedgerTable", () => {
  it("computes running balances and totals from the opening balance", () => {
    const { container } = render(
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
    const root = container.querySelector('[data-slot="ledger-table"]')
    expect(root?.getAttribute("data-entry-count")).toBe("2")
    expect(root?.hasAttribute("data-closing-negative")).toBe(false)
    expect(container.querySelector("[data-entry-id='b']")).toBeTruthy()
    // Balance figures restage with a pop tween when they change.
    const balance = Array.from(container.querySelectorAll("span")).find((s) => s.textContent === "$130.00")
    expect(balance?.className).toContain("s02-pop-in")
  })

  it("announces a negative balance in words, not colour alone", () => {
    const { container } = render(
      <LedgerTable
        openingBalance={0}
        entries={[{ id: "a", date: "2026-12-01", description: "Overdraft fee", debit: 40 }]}
      />,
    )
    const root = container.querySelector('[data-slot="ledger-table"]')
    expect(root?.getAttribute("data-closing-negative")).toBe("true")
    expect(root?.textContent).toContain("Negative closing balance")
    expect(root?.textContent).toContain("-$40.00")
  })

  it("renders the empty state without a footer", () => {
    const { container } = render(<LedgerTable entries={[]} />)
    expect(screen.getByText("No entries.")).toBeTruthy()
    expect(container.querySelector('[data-slot="ledger-table"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="table-footer"]')).toBeNull()
  })

  it("living example starts static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Operating account \u00b7 December")).toBeTruthy()
    const root = container.querySelector('[data-slot="ledger-table"]')
    expect(root?.getAttribute("data-entry-count")).toBe("1")
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.queryByRole("button", { name: /Post next entry/ })).toBeNull()
  })
})
