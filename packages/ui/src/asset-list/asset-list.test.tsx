import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AssetList } from "./asset-list"
import Example from "./examples/asset-list"

describe("asset-list", () => {
  it("renders dense rows with dotmatrix meta", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="asset-list"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="asset-list-row"]')).toHaveLength(4)
    expect(screen.getByText("relay-hero.png")).toBeTruthy()
    expect(screen.getAllByText("2.4 MB").length).toBeGreaterThan(0)
  })

  it("toggles selection and updates the count", () => {
    render(<Example />)
    const checkbox = screen.getByRole("checkbox", { name: /Select launch-cut/ })
    fireEvent.click(checkbox)
    expect(checkbox.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/2 selected/)).toBeTruthy()
  })

  it("marks the toggled row data-selected and stages rows in", () => {
    const { container } = render(<Example />)
    const rows = [...container.querySelectorAll('[data-slot="asset-list-row"]')]
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(rows[1]?.getAttribute("data-selected")).toBeNull()
    fireEvent.click(screen.getByRole("checkbox", { name: /Select launch-cut/ }))
    expect(rows[1]?.getAttribute("data-selected")).toBe("true")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state", () => {
    render(<AssetList assets={[]} />)
    expect(screen.getByText("No assets yet")).toBeTruthy()
  })
})
