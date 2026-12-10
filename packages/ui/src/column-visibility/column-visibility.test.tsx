import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ColumnVisibility } from "./column-visibility"
import type { ColumnVisibilityColumn, ColumnVisibilityRow } from "./column-visibility.types"

const COLUMNS: ColumnVisibilityColumn[] = [
  { key: "relay", label: "Relay", kind: "mono", hideable: false },
  { key: "name", label: "Name" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ColumnVisibilityRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", uptime: "99.2%" },
]

describe("ColumnVisibility", () => {
  it("renders all columns and hides one when its toggle is unchecked", () => {
    const onHiddenKeysChange = vi.fn()
    render(<ColumnVisibility columns={COLUMNS} rows={ROWS} onHiddenKeysChange={onHiddenKeysChange} />)
    expect(screen.getByRole("columnheader", { name: "Uptime" })).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Show Uptime column" }))
    expect(screen.queryByRole("columnheader", { name: "Uptime" })).toBeNull()
    expect(onHiddenKeysChange).toHaveBeenLastCalledWith(["uptime"])

    fireEvent.click(screen.getByRole("checkbox", { name: "Show Uptime column" }))
    expect(screen.getByRole("columnheader", { name: "Uptime" })).toBeTruthy()
  })

  it("keeps non-hideable columns checked and disabled", () => {
    render(<ColumnVisibility columns={COLUMNS} rows={ROWS} />)
    const relay = screen.getByRole("checkbox", { name: "Show Relay column" })
    expect(relay.getAttribute("aria-disabled")).toBe("true")
    expect(relay.getAttribute("aria-checked")).toBe("true")
  })

  it("prevents hiding the last visible column", () => {
    render(<ColumnVisibility columns={COLUMNS} rows={ROWS} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Show Name column" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Show Uptime column" }))
    const relay = screen.getByRole("checkbox", { name: "Show Relay column" })
    expect(screen.getByRole("columnheader", { name: "Relay" })).toBeTruthy()
    expect(relay.getAttribute("aria-disabled")).toBe("true")
  })
})
