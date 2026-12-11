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

  it("marks selected cards with data-selected after select-all", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Select all" }))
    const cards = [...container.querySelectorAll('[data-slot="asset-card"]')]
    expect(cards.filter((card) => card.getAttribute("data-selected") === "true")).toHaveLength(6)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(
      [...container.querySelectorAll('[data-slot="asset-card"]')].filter(
        (card) => card.getAttribute("data-selected") === "true",
      ),
    ).toHaveLength(0)
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state with no assets", () => {
    render(<AssetGrid assets={[]} />)
    expect(screen.getByText("No assets yet")).toBeTruthy()
  })
})
