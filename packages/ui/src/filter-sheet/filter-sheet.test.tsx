import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FilterSheet } from "./filter-sheet"
import { filterSheetVariants } from "./filter-sheet.variants"
import Example from "./examples/filter-sheet"

describe("FilterSheet", () => {
  it("commits draft checkbox choices only on Apply", () => {
    const onValueChange = vi.fn()
    render(<FilterSheet onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Filters" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Active" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Alerts" }))
    expect(onValueChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: /Apply filters/ }))
    expect(onValueChange).toHaveBeenCalledWith(expect.arrayContaining(["active", "alerts"]))
    expect(onValueChange.mock.calls[0][0]).toHaveLength(2)
  })

  it("clear-all empties the draft before apply", () => {
    const onValueChange = vi.fn()
    render(<FilterSheet defaultValue={["active"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Filters, 1 active/ }))
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }))
    fireEvent.click(screen.getByRole("button", { name: "Apply filters" }))
    expect(onValueChange).toHaveBeenCalledWith([])
  })

  it("discards the draft when the sheet closes without applying", () => {
    const onValueChange = vi.fn()
    render(<FilterSheet onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Filters" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Failed" }))
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("supports the quiet variant and shows the active count", () => {
    render(<FilterSheet variant="quiet" defaultValue={["active", "paused"]} />)
    expect(filterSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: /Filters, 2 active/ }).textContent).toContain("2")
  })

  it("example readout follows applied filters", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Filters" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Telemetry" }))
    fireEvent.click(screen.getByRole("button", { name: /Apply filters/ }))
    expect(screen.getByText("ACTIVE / TELEMETRY")).toBeTruthy()
  })
})
