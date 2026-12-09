import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VariantGrid } from "./variant-grid"
import Example from "./examples/variant-grid"

describe("VariantGrid", () => {
  it("renders a seed × style matrix and selects a cell", () => {
    const onSelect = vi.fn()
    render(<VariantGrid seeds={[1, 2]} styles={["Photo", "Anime"]} onSelect={onSelect} />)
    const cell = screen.getByRole("radio", { name: "Seed 2, style Anime" })
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith({ seed: 2, style: "Anime", id: "2::Anime" })
    expect(cell.getAttribute("aria-checked")).toBe("true")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="variant-grid"]')).toBeTruthy()
  })
})
