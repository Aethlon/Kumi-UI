import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelComparison } from "./model-comparison"
import { ModelComparisonExample } from "./examples/model-comparison"

const models = [
  { id: "flash", label: "Flash", contextWindow: 256_000, inputPricePer1M: 0.15, latencyMs: 420, quality: 78 },
  { id: "frontier", label: "Frontier", contextWindow: 1_000_000, inputPricePer1M: 5, latencyMs: 2400, quality: 96 },
]

describe("ModelComparison", () => {
  it("renders a comparison table with best values marked", () => {
    render(<ModelComparison models={models} />)
    expect(screen.getByRole("columnheader", { name: /Flash/ })).toBeTruthy()
    expect(screen.getByRole("rowheader", { name: "Latency" })).toBeTruthy()
    expect(screen.getAllByText("best").length).toBeGreaterThan(0)
  })

  it("asks for at least two models", () => {
    render(<ModelComparison models={[models[0] as (typeof models)[number]]} />)
    expect(screen.getByText("Add at least two models to compare.")).toBeTruthy()
  })

  it("adds a third model from the interactive example", () => {
    render(<ModelComparisonExample />)
    expect(screen.queryByRole("columnheader", { name: /Balanced/ })).toBeFalsy()
    fireEvent.click(screen.getByRole("button", { name: "Add Balanced to compare" }))
    expect(screen.getByRole("columnheader", { name: /Balanced/ })).toBeTruthy()
  })

  it("drives its motion from state: staggered rows, check pops, reduced-motion safe", () => {
    const { container } = render(<ModelComparison models={models} />)
    expect(container.querySelector("tbody")?.className).toContain("s02-list-in")
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    const scroller = container.querySelector(".overflow-x-auto")
    expect(scroller?.className).toContain("overscroll-contain")
    const badgeStrip = container.querySelector('[aria-label="Models compared"]')
    expect(badgeStrip?.getAttribute("aria-live")).toBe("polite")
    expect(badgeStrip?.className).toContain("s02-list-in")
  })
})
