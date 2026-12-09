import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AssetGrid } from "./asset-grid"
import Example from "./examples/asset-grid"

describe("asset-grid", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="asset-grid"]')).toBeTruthy()
    expect(screen.getByText("Generated assets")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="asset-card"]')).toHaveLength(6)
  })

  it("select-all updates the count header", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Select all" }))
    expect(screen.getAllByText(/6 selected/).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(screen.getAllByText(/0 selected/).length).toBeGreaterThan(0)
  })

  it("delete removes a card from the example grid", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Delete spec-sheet/ }))
    expect(screen.queryByText("spec-sheet.pdf")).toBeNull()
    expect(screen.getByText(/Deleted spec-sheet/)).toBeTruthy()
  })

  it("renders an empty state with no assets", () => {
    render(<AssetGrid assets={[]} />)
    expect(screen.getByText("No assets yet")).toBeTruthy()
  })
})
