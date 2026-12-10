import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ContributionGraph } from "./contribution-graph"
import type { ContributionGraphDay } from "./contribution-graph.types"

afterEach(cleanup)

const DATA: ContributionGraphDay[] = [
  { date: "2026-12-07", count: 3 },
  { date: "2026-12-08", count: 0 },
  { date: "2026-12-10", count: 9 },
]

describe("ContributionGraph", () => {
  it("renders cells with totals, month labels and legend", () => {
    const { container } = render(<ContributionGraph data={DATA} />)
    expect(container.querySelector('[data-slot="contribution-graph"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="contribution-graph-cell"]')).toHaveLength(3)
    expect(screen.getByText(/12 CONTRIBUTIONS/)).toBeTruthy()
    expect(screen.getByText("Dec")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Dec 10, 2026: 9 contributions/ })).toBeTruthy()
    expect(screen.getByText(/Less/)).toBeTruthy()
  })

  it("updates readout on hover and reports selection", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(<ContributionGraph data={DATA} onDayHover={onHover} onDaySelect={onSelect} />)
    const cell = screen.getByRole("button", { name: /Dec 7, 2026: 3 contributions/ })
    fireEvent.mouseEnter(cell)
    expect(onHover).toHaveBeenCalledWith(DATA[0], 0)
    expect(screen.getByText(/Dec 7, 2026: 3 contributions/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith(DATA[0], 0)
  })

  it("generates 52 weeks by default", () => {
    const { container } = render(<ContributionGraph endDate="2026-12-10" />)
    expect(container.querySelectorAll('[data-slot="contribution-graph-cell"]')).toHaveLength(364)
  })
})
