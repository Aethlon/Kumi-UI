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

  it("exposes motion-ready state, 44px mobile targets and an insert confirmation", () => {
    const { container } = render(<TableComposer />)
    const root = container.querySelector('[data-slot="table-composer"]')
    expect(root?.getAttribute("data-rows")).toBe("3")
    expect(root?.getAttribute("data-columns")).toBe("3")
    expect(root?.getAttribute("data-header-row")).toBe("true")
    expect(screen.getByRole("button", { name: "Increase rows" }).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: /insert table/i }).className).toContain("max-sm:min-h-11")
    expect(container.querySelector('[data-slot="table-composer-size"]')?.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="table-composer-grid"]')?.className).toContain("overscroll-contain")
    const headerToggle = screen.getByRole("button", { name: /header row/i })
    expect(headerToggle.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(headerToggle)
    expect(headerToggle.getAttribute("aria-pressed")).toBe("false")
    expect(screen.queryByText(/Table inserted/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /insert table/i }))
    expect(screen.getByText(/Table inserted · 3 × 3/)).toBeTruthy()
    expect(root?.getAttribute("data-inserted")).toBe("true")
  })
})
