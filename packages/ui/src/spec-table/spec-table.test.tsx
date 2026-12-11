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

  it("expands and collapses the note row through the grid-rows region", () => {
    const onExpandedChange = vi.fn()
    const { container } = render(<SpecTable rows={ROWS} onExpandedChange={onExpandedChange} />)
    const button = screen.getByRole("button", { name: "Details for Dimensions" })
    const region = container.querySelector('[data-slot="spec-table-note-region"]')
    /* Collapsed: region is closed, inert and animating toward 0fr. */
    expect(region?.getAttribute("data-closed")).toBe("true")
    expect(region?.getAttribute("aria-hidden")).toBe("true")
    expect(region?.className).toContain("grid-rows-[0fr]")
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    fireEvent.click(button)
    expect(screen.getByText("With conveyor extension.")).toBeTruthy()
    expect(button.getAttribute("aria-expanded")).toBe("true")
    expect(region?.getAttribute("data-open")).toBe("true")
    expect(region?.className).toContain("grid-rows-[1fr]")
    expect(onExpandedChange).toHaveBeenCalledWith("dim")
    fireEvent.click(button)
    expect(region?.getAttribute("data-closed")).toBe("true")
    expect(button.getAttribute("aria-expanded")).toBe("false")
  })

  it("renders the empty message and exposes a data-slot", () => {
    const { container } = render(<SpecTable rows={[]} />)
    expect(screen.getByText("No specifications.")).toBeTruthy()
    expect(container.querySelector('[data-slot="spec-table"]')).toBeTruthy()
  })
})
