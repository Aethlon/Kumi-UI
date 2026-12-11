import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ColumnVisibility } from "./column-visibility"
import type { ColumnVisibilityColumn, ColumnVisibilityRow } from "./column-visibility.types"
import Example from "./examples/column-visibility"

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

  it("prints the visible column count as toggles change", () => {
    const { container } = render(<ColumnVisibility columns={COLUMNS} rows={ROWS} />)
    const group = container.querySelector('[data-slot="column-visibility"] [role="group"]')
    expect(group?.getAttribute("data-visible-count")).toBe("3")
    expect(screen.getByText("3 / 3 VISIBLE")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Show Uptime column" }))
    expect(group?.getAttribute("data-visible-count")).toBe("2")
    expect(screen.getByText("2 / 3 VISIBLE")).toBeTruthy()
    const label = screen.getByRole("checkbox", { name: "Show Name column" }).parentElement
    expect(label?.className).toContain("min-h-11")
  })

  it("living example starts with Samples hidden and hands over on toggle", () => {
    const { container } = render(<Example />)
    expect(screen.queryByRole("columnheader", { name: "Samples" })).toBeNull()
    expect(screen.getByRole("columnheader", { name: "Uptime" })).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Show Uptime column" }))
    expect(screen.queryByRole("columnheader", { name: "Uptime" })).toBeNull()
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute("data-autoplay", "handed-over")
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
