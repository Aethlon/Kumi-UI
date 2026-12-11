import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MatrixTable } from "./matrix-table"
import Example from "./examples/matrix-table"

const PROPS = {
  label: "Usage matrix",
  rowLabels: ["Search", "Exports"],
  columnLabels: ["Free", "Pro"],
  values: [
    [10, 90],
    [40, null],
  ] as (number | null)[][],
}

afterEach(cleanup)

describe("MatrixTable", () => {
  it("renders labelled cells including a no-data dash", () => {
    render(<MatrixTable {...PROPS} />)
    expect(screen.getByRole("button", { name: "Search, Free, 10" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Exports, Pro, no data" })).toBeTruthy()
    expect(screen.getByText("10 - 90")).toBeTruthy()
  })

  it("highlights the row and column headers on hover", () => {
    render(<MatrixTable {...PROPS} />)
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Search, Pro, 90" }))
    const rowHead = screen.getByRole("rowheader", { name: "Search" })
    const columnHead = screen.getByRole("columnheader", { name: "Pro" })
    expect(rowHead.className).toContain("bg-accent")
    expect(columnHead.className).toContain("bg-accent")
  })

  it("selects a cell on click and reports it", () => {
    const onCellSelect = vi.fn()
    render(<MatrixTable {...PROPS} onCellSelect={onCellSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Exports, Free, 40" }))
    expect(onCellSelect).toHaveBeenCalledWith({
      rowIndex: 1,
      rowLabel: "Exports",
      columnIndex: 0,
      columnLabel: "Free",
      value: 40,
    })
    expect(screen.getByRole("status").textContent).toContain("Exports / Free")
  })

  it("renders an empty state", () => {
    render(<MatrixTable label="Usage matrix" rowLabels={[]} columnLabels={[]} values={[]} />)
    expect(screen.getByText("No matrix data yet.")).toBeTruthy()
  })

  it("renders its living example and hands over on cell selection", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Weekly active usage by feature and plan (%)")).toBeTruthy()
    expect(["on", "static"]).toContain(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay"))
    fireEvent.click(screen.getByRole("button", { name: "Search, Enterprise, 100%" }))
    expect(screen.getByRole("status").textContent).toContain("Search / Enterprise")
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("gives cells a 44px touch target and a press state", () => {
    render(<MatrixTable {...PROPS} />)
    const cell = screen.getByRole("button", { name: "Search, Free, 10" })
    expect(cell.className).toContain("min-h-11")
    expect(cell.className).toContain("active:scale-[0.96]")
  })
})
