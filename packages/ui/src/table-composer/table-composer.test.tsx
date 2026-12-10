import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TableComposer } from "./table-composer"

describe("TableComposer", () => {
  it("renders the grid and draft with a labelled textarea", () => {
    render(<TableComposer label="Report table" />)
    expect(screen.getByText("Report table")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    expect(screen.getByLabelText("Row 1 column 1")).toBeTruthy()
  })

  it("inserts a markdown table built from edited cells", () => {
    const onValueChange = vi.fn()
    render(<TableComposer defaultValue="Intro" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Row 1 column 1"), { target: { value: "Team" } })
    fireEvent.click(screen.getByRole("button", { name: /insert table/i }))
    expect(onValueChange).toHaveBeenCalledWith(expect.stringContaining("| Team | Status | Owner |"))
    expect(onValueChange.mock.calls[0][0]).toContain("| --- | --- | --- |")
  })

  it("resizes the grid with the steppers", () => {
    const { container } = render(<TableComposer />)
    fireEvent.click(screen.getByRole("button", { name: "Increase columns" }))
    expect(container.querySelector('[data-slot="table-composer"]')?.textContent).toContain("3 × 4")
    expect(screen.getByLabelText("Row 1 column 4")).toBeTruthy()
  })
})
