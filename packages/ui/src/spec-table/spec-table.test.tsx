import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SpecTable } from "./spec-table"

const ROWS = [
  { id: "dim", name: "Dimensions", value: "820 mm", unit: "mm", note: "With conveyor extension." },
  { id: "weight", name: "Dry weight", value: "86.4", unit: "kg" },
]

describe("SpecTable", () => {
  it("renders specification, value and unit columns", () => {
    render(<SpecTable rows={ROWS} />)
    expect(screen.getByText("Dimensions")).toBeTruthy()
    expect(screen.getByText("86.4")).toBeTruthy()
    expect(screen.getByText("kg")).toBeTruthy()
  })

  it("expands and collapses the note row", () => {
    const onExpandedChange = vi.fn()
    render(<SpecTable rows={ROWS} onExpandedChange={onExpandedChange} />)
    const button = screen.getByRole("button", { name: "Details for Dimensions" })
    expect(screen.queryByText("With conveyor extension.")).toBeNull()
    fireEvent.click(button)
    expect(screen.getByText("With conveyor extension.")).toBeTruthy()
    expect(button.getAttribute("aria-expanded")).toBe("true")
    expect(onExpandedChange).toHaveBeenCalledWith("dim")
    fireEvent.click(button)
    expect(screen.queryByText("With conveyor extension.")).toBeNull()
  })

  it("renders the empty message and exposes a data-slot", () => {
    const { container } = render(<SpecTable rows={[]} />)
    expect(screen.getByText("No specifications.")).toBeTruthy()
    expect(container.querySelector('[data-slot="spec-table"]')).toBeTruthy()
  })
})
