import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PerfBudget } from "./perf-budget"
import Example from "./examples/perf-budget"

const budgets = [
  { id: "js", label: "JavaScript", current: 182, budget: 200, unit: "KB" },
  { id: "css", label: "CSS", current: 64, budget: 50, unit: "KB" },
]

describe("PerfBudget", () => {
  it("judges each budget pass or fail with percent used", () => {
    const { container } = render(<PerfBudget budgets={budgets} />)
    expect(container.querySelector('[data-slot="perf-budget"]')).toBeTruthy()
    expect(screen.getByText("PASS")).toBeTruthy()
    expect(screen.getByText("FAIL")).toBeTruthy()
    expect(screen.getByText("91% USED")).toBeTruthy()
    expect(screen.getByText("128% USED")).toBeTruthy()
    expect(screen.getByText("1/2 PASSING")).toBeTruthy()
    expect(container.querySelector('[data-budget="css"]')?.getAttribute("data-passing")).toBe("false")
    expect(container.textContent).toContain("18 KB LEFT")
    expect(container.textContent).toContain("14 KB OVER")
  })

  it("shows an empty state", () => {
    render(<PerfBudget budgets={[]} />)
    expect(screen.getByText("No budgets set")).toBeTruthy()
  })

  it("bars mount-grow and the list staggers in", () => {
    const { container } = render(<PerfBudget budgets={budgets} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const indicators = container.querySelectorAll('[data-slot="progress-indicator"]')
    expect(indicators.length).toBeGreaterThan(0)
    expect(screen.getByText("91% USED")).toBeTruthy()
  })

  it("example stays static under reduced motion with all budgets passing", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getAllByText("PASS").length).toBe(3)
    expect(screen.getByText("3/3 PASSING")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("example growing JS past budget flips it to FAIL", () => {
    render(<PerfBudget budgets={[{ id: "js", label: "JavaScript", current: 206, budget: 200, unit: "KB" }]} />)
    expect(screen.getByText("FAIL")).toBeTruthy()
    expect(screen.getByText("0/1 PASSING")).toBeTruthy()
  })
})
