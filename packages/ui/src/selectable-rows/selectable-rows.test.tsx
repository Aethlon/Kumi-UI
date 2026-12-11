import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SelectableRows } from "./selectable-rows"
import Example from "./examples/selectable-rows"
import type { SelectableRowsColumn, SelectableRowsRow } from "./selectable-rows.types"

const COLUMNS: SelectableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
]

const ROWS: SelectableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle" },
]

describe("SelectableRows", () => {
  it("toggles a row and updates the count", () => {
    const onSelectionChange = vi.fn()
    const { container } = render(
      <SelectableRows columns={COLUMNS} rows={ROWS} onSelectionChange={onSelectionChange} />,
    )
    expect(screen.getByText("00 selected")).toBeTruthy()
    expect(container.querySelector('[data-slot="selectable-rows"]')?.getAttribute("data-selected-count")).toBe("0")
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Reflow oven M2" }))
    expect(screen.getByText("01 selected")).toBeTruthy()
    expect(container.querySelector('[data-slot="selectable-rows"]')?.getAttribute("data-selected-count")).toBe("1")
    expect(screen.getByRole("row", { name: /Reflow oven M2/ }).getAttribute("data-state")).toBe("selected")
    expect(onSelectionChange).toHaveBeenLastCalledWith(["r1"], expect.objectContaining({ id: "r1" }))
  })

  it("selects all from the header and clears from the toolbar", () => {
    render(<SelectableRows columns={COLUMNS} rows={ROWS} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Select all rows" }))
    expect(screen.getByText("03 selected")).toBeTruthy()
    const clear = screen.getByRole("button", { name: "Clear selection" })
    expect(clear.className).toContain("min-h-11")
    expect(clear.className).toContain("s02-overlay-in")
    expect(clear.className).toContain("active:scale-[0.98]")
    fireEvent.click(clear)
    expect(screen.getByText("00 selected")).toBeTruthy()
  })

  it("tones status dots while keeping the printed word", () => {
    const statusColumns: SelectableRowsColumn[] = [
      { key: "name", label: "Name" },
      { key: "status", label: "Status", kind: "status" },
    ]
    const { container } = render(
      <SelectableRows
        columns={statusColumns}
        rows={[{ id: "r1", name: "Reflow oven M2", status: "Live" }]}
      />,
    )
    const dot = container.querySelector("[data-status-dot]")
    expect(dot?.getAttribute("class")).toContain("bg-rx-emerald")
    expect(screen.getByText("Live")).toBeTruthy()
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("01 selected")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Conveyor belt 4" }))
    expect(screen.getByText("02 selected")).toBeTruthy()
  })

  it("respects defaultSelectedIds", () => {
    render(<SelectableRows columns={COLUMNS} rows={ROWS} defaultSelectedIds={["r2"]} />)
    expect(screen.getByText("01 selected")).toBeTruthy()
    expect(screen.getByRole("checkbox", { name: "Select Conveyor belt 4" }).getAttribute("aria-checked")).toBe("true")
  })
})
