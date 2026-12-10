import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ColumnChart } from "./column-chart"

const DATA = [
  { label: "Search", value: 128 },
  { label: "Summarise", value: 84 },
  { label: "Draft", value: 52 },
]

describe("ColumnChart", () => {
  it("renders one horizontal bar point per datum", () => {
    const { container } = render(<ColumnChart data={DATA} title="Tokens by task" />)
    expect(container.querySelector('[data-slot="column-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Tokens by task column chart/ })).toBeTruthy()
    expect(screen.getByText("Search: 128")).toBeTruthy()
  })

  it("highlights a row on hover and on focus", () => {
    const { container } = render(<ColumnChart data={DATA} title="Tokens by task" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[0])
    expect(container.querySelector('[data-slot="column-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
    expect(screen.getByText(/Search · 128/)).toBeTruthy()
    fireEvent.mouseLeave(points[0])
    fireEvent.focus(points[2])
    expect(container.querySelector('[data-slot="column-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<ColumnChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
