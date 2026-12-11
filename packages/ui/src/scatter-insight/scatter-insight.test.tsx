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

  it("selector chips keep 44px touch targets and points activate from the keyboard", () => {
    render(<ScatterInsight points={POINTS} xMax={1000} yMax={5} />)
    const chip = screen.getAllByRole("button", { name: /gamma/ })[1] as HTMLElement
    expect(chip.className).toContain("min-h-11")
    const point = screen.getAllByRole("button", { name: /gamma/ })[0] as HTMLElement
    fireEvent.keyDown(point, { key: "Enter" })
    expect(screen.getByText(/SELECTED gamma/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<ScatterInsightExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getAllByText(/SELECTED af-south-1/)[0]).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
