import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ComparisonTable } from "./comparison-table"
import type { ComparisonColumn, ComparisonRow } from "./comparison-table.types"
import Example from "./examples/comparison-table"

const COLUMNS: ComparisonColumn[] = [
  { id: "starter", label: "Starter", sublabel: "$29/mo" },
  { id: "pro", label: "Pro", sublabel: "$99/mo", highlight: true },
]

const ROWS: ComparisonRow[] = [
  { id: "sso", label: "SSO / SAML", group: "Security", values: [false, true] },
  { id: "audit", label: "Audit log", group: "Security", values: [false, false] },
  { id: "storage", label: "Storage", group: "Core", values: ["10 GB", null] },
]

afterEach(cleanup)

describe("ComparisonTable", () => {
  it("renders grouped rows, the recommended badge and check states as words", () => {
    render(<ComparisonTable label="Plan comparison" columns={COLUMNS} rows={ROWS} />)
    expect(screen.getByText("Recommended")).toBeTruthy()
    expect(screen.getByText("Security")).toBeTruthy()
    expect(screen.getByRole("button", { name: "SSO / SAML, Pro: Included" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "SSO / SAML, Starter: Not included" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Storage, Pro: Not applicable" })).toBeTruthy()
    expect(screen.getAllByRole("img", { name: "Included" }).length).toBe(1)
  })

  it("selects a cell and reports the typed value", () => {
    const onCellSelect = vi.fn()
    render(
      <ComparisonTable label="Plan comparison" columns={COLUMNS} rows={ROWS} onCellSelect={onCellSelect} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Storage, Starter: 10 GB" }))
    expect(onCellSelect).toHaveBeenCalledWith({
      rowLabel: "Storage",
      columnId: "starter",
      columnLabel: "Starter",
      value: "10 GB",
    })
    expect(screen.getByRole("status").textContent).toContain("Storage on Starter: 10 GB")
  })

  it("renders an empty state", () => {
    render(<ComparisonTable label="Plan comparison" columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No comparison data yet.")).toBeTruthy()
  })

  it("marks the selected cell, gives it a 44px target and stages the readout", () => {
    const { container } = render(
      <ComparisonTable label="Plan comparison" columns={COLUMNS} rows={ROWS} />,
    )
    const reveal = container.querySelector('[data-slot="comparison-table-status-reveal"]')
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    const cell = screen.getByRole("button", { name: "Storage, Starter: 10 GB" })
    expect(cell.className).toContain("min-h-11")
    expect(cell.className).toContain("active:scale-[0.98]")
    fireEvent.click(cell)
    expect(cell).toHaveAttribute("data-selected", "true")
    expect(reveal?.className).toContain("grid-rows-[1fr]")
  })

  it("renders its interactive example with billing and filter toggles", () => {
    render(<Example />)
    expect(screen.getByText("8 features shown")).toBeTruthy()
    expect(screen.getByText("$99/mo")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Monthly billing" }))
    expect(screen.getByText("$79/mo billed yearly")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show Pro features only" }))
    expect(screen.getByText("5 features shown")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /Audit log/ })).toBeNull()
  })

  it("living example hands over permanently on a toggle", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Monthly billing" }))
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute(
      "data-autoplay",
      "handed-over",
    )
  })
})
