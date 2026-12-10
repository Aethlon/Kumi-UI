import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ExportTable } from "./export-table"
import type { ExportTableColumn, ExportTableRow } from "./export-table.types"

const COLUMNS: ExportTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExportTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow, oven M2", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", uptime: "100.0%" },
]

const writeText = vi.fn(async (_value: string) => undefined)
const originalClipboard = navigator.clipboard

afterEach(() => {
  writeText.mockClear()
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: originalClipboard })
})

describe("ExportTable", () => {
  it("copies the CSV payload to the clipboard and reports it", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } })
    const onCopyCsv = vi.fn()
    render(<ExportTable columns={COLUMNS} rows={ROWS} onCopyCsv={onCopyCsv} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy CSV" }))

    expect(await screen.findByText(/CSV copied - 02 rows/)).toBeTruthy()
    expect(writeText).toHaveBeenCalledTimes(1)
    const payload = String(writeText.mock.calls[0]?.[0] ?? "")
    expect(payload).toContain("Relay,Name,Uptime")
    expect(payload).toContain('#A013F,"Reflow, oven M2",99.2%')
    expect(payload).toContain("#B77C2,Conveyor belt 4,100.0%")
    expect(onCopyCsv).toHaveBeenCalledWith(payload, ROWS)
  })

  it("falls back to the visible payload when the clipboard is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined })
    render(<ExportTable columns={COLUMNS} rows={ROWS} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy CSV" }))
    expect(await screen.findByText("Copy-ready CSV is shown below")).toBeTruthy()
    expect(screen.getByText(/Relay,Name,Uptime/)).toBeTruthy()
  })

  it("renders rows in the grid", () => {
    render(<ExportTable columns={COLUMNS} rows={ROWS} />)
    expect(screen.getByText("Reflow, oven M2")).toBeTruthy()
    expect(screen.getByText("02 rows")).toBeTruthy()
  })
})
