import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutGrid, LayoutGridItem } from "./layout-grid"
import Example from "./examples/layout-grid"

describe("LayoutGrid", () => {
  it("renders the example grid in the three-column pattern", () => {
    const { container } = render(<Example />)
    const grid = container.querySelector('[data-slot="layout-grid"]')
    expect(grid?.getAttribute("data-variant")).toBe("three")
    expect(screen.getByText("Alpha")).toBeTruthy()
    expect(screen.getAllByText(/Panel cell/)).toHaveLength(6)
  })

  it("switches pattern and marks the clicked cell active", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "12-col" }))
    const grid = container.querySelector('[data-slot="layout-grid"]')
    expect(grid?.getAttribute("data-variant")).toBe("twelve")

    fireEvent.click(screen.getByText("Charlie"))
    expect(screen.getByText("Active / Charlie")).toBeTruthy()
    const active = container.querySelector('[data-active="true"]')
    expect(active?.textContent).toContain("Charlie")
  })

  it("applies a column span to items in the twelve-column pattern", () => {
    const { container } = render(
      <LayoutGrid variant="twelve">
        <LayoutGridItem span="8">Wide</LayoutGridItem>
        <LayoutGridItem span="4">Narrow</LayoutGridItem>
      </LayoutGrid>,
    )
    const wide = container.querySelector('[data-span="8"]')
    expect(wide?.className).toContain("sm:col-span-8")
    expect(screen.getByText("Wide")).toBeTruthy()
  })
})
