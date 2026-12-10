import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScatterInsight } from "./scatter-insight"
import { ScatterInsightExample } from "./examples/scatter-insight"

const POINTS = [
  { id: "a", label: "alpha", x: 100, y: 1 },
  { id: "b", label: "beta", x: 500, y: 3, highlight: true },
  { id: "c", label: "gamma", x: 900, y: 4 },
]

describe("ScatterInsight", () => {
  it("renders the plot and insight callout", () => {
    render(<ScatterInsight points={POINTS} xMax={1000} yMax={5} insight="Beta climbs fastest." />)
    expect(screen.getByText("Beta climbs fastest.")).toBeTruthy()
    expect(screen.getByRole("img", { name: /Scatter plot of 3 points/ })).toBeTruthy()
    expect(screen.getByText(/SELECTED beta/)).toBeTruthy()
  })

  it("exposes a data-slot", () => {
    const { container } = render(<ScatterInsight points={POINTS} />)
    expect(container.querySelector('[data-slot="scatter-insight"]')).toBeTruthy()
  })

  it("selects another point from the chips", () => {
    render(<ScatterInsight points={POINTS} xMax={1000} yMax={5} />)
    fireEvent.click(screen.getAllByRole("button", { name: /gamma/ })[1] as HTMLElement)
    expect(screen.getByText(/SELECTED gamma/)).toBeTruthy()
  })

  it("updates the selection from the interactive example", () => {
    render(<ScatterInsightExample />)
    const before = screen.getAllByText(/SELECTED/)[0]?.textContent
    fireEvent.click(screen.getAllByRole("button", { name: /us-west-2/ })[0] as HTMLElement)
    expect(screen.getAllByText(/SELECTED/)[0]?.textContent).not.toBe(before)
    expect(screen.getAllByText(/SELECTED us-west-2/)[0]).toBeTruthy()
  })
})
