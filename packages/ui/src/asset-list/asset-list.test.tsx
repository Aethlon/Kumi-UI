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

  it("renders an empty state", () => {
    render(<AssetList assets={[]} />)
    expect(screen.getByText("No assets yet")).toBeTruthy()
  })
})
