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

  it("example growing JS past budget flips it to FAIL", () => {
    render(<Example />)
    expect(screen.getAllByText("PASS").length).toBe(3)
    fireEvent.click(screen.getByRole("button", { name: "Add 24 KB JavaScript" }))
    expect(screen.getByText("FAIL")).toBeTruthy()
    expect(screen.getByText("2/3 PASSING")).toBeTruthy()
  })
})
