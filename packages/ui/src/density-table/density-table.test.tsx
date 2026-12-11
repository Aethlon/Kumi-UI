import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DensityTable } from "./density-table"
import type { DensityTableColumn, DensityTableRow } from "./density-table.types"

const COLUMNS: DensityTableColumn[] = [
  { key: "name", label: "Name" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: DensityTableRow[] = [
  { id: "r1", name: "Reflow oven M2", uptime: "99.2%" },
  { id: "r2", name: "Conveyor belt 4", uptime: "100.0%" },
]

describe("DensityTable", () => {
  it("defaults to comfortable density", () => {
    const { container } = render(<DensityTable columns={COLUMNS} rows={ROWS} />)
    const root = container.querySelector('[data-slot="density-table"]')
    expect(root?.getAttribute("data-density")).toBe("comfortable")
    expect(screen.getByRole("button", { name: "Comfortable" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("switches to compact padding and reports the change", () => {
    const onDensityChange = vi.fn()
    const { container } = render(<DensityTable columns={COLUMNS} rows={ROWS} onDensityChange={onDensityChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Compact" }))
    const root = container.querySelector('[data-slot="density-table"]')
    expect(root?.getAttribute("data-density")).toBe("compact")
    expect(root?.className).toContain("[&_td]:py-1.5")
    expect(onDensityChange).toHaveBeenLastCalledWith("compact")
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
  })

  it("gives density switches a 44px target and pairs status colour with a printed word", () => {
    render(
      <DensityTable
        columns={[{ key: "status", label: "Status", kind: "status" }]}
        rows={[{ id: "r1", status: "Live" }]}
      />,
    )
    expect(screen.getByRole("button", { name: "Compact" }).className).toContain("min-h-11")
    const badge = screen.getByText("Live")
    expect(badge.textContent).toContain("Live")
    expect(badge.querySelector("span")).toBeTruthy()
    expect(badge.querySelector("span")?.className).toContain("bg-rx-emerald")
  })
})
