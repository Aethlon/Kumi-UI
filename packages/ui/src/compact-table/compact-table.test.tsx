import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CompactTable } from "./compact-table"
import type { CompactTableColumn, CompactTableRow } from "./compact-table.types"

const COLUMNS: CompactTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: CompactTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", samples: 942 },
]

describe("CompactTable", () => {
  it("renders the dense preset with a row count", () => {
    const { container } = render(<CompactTable columns={COLUMNS} rows={ROWS} />)
    const root = container.querySelector('[data-slot="compact-table"]')
    expect(root?.getAttribute("data-density")).toBe("compact")
    expect(root?.className).toContain("[&_td]:py-1.5")
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText("02 rows")).toBeTruthy()
  })

  it("hides the count when showCount is false and shows the empty message", () => {
    render(<CompactTable columns={COLUMNS} rows={[]} showCount={false} />)
    expect(screen.queryByText("00 rows")).toBeNull()
    expect(screen.getByText("No rows to show.")).toBeTruthy()
  })
})
