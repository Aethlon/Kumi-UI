import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CostBreakdown } from "./cost-breakdown"
import { CostBreakdownExample } from "./examples/cost-breakdown"

describe("CostBreakdown", () => {
  it("renders per-row costs, shares, and the total", () => {
    const { container } = render(
      <CostBreakdown
        items={[
          { label: "reasoning", cost: 3 },
          { label: "chat", cost: 1 },
        ]}
      />,
    )
    expect(screen.getByText("reasoning")).toBeTruthy()
    expect(screen.getByText("$3.00")).toBeTruthy()
    expect(screen.getByText("$4.00 TOTAL")).toBeTruthy()
    expect(container.querySelector('[data-slot="cost-breakdown"]')).toBeTruthy()
    const bar = screen.getByRole("progressbar", { name: "reasoning share" })
    expect(bar.getAttribute("aria-valuenow")).toBe("75")
  })

  it("shows the empty label with no items", () => {
    render(<CostBreakdown items={[]} />)
    expect(screen.getByText("No cost recorded yet.")).toBeTruthy()
  })

  it("reorders rows from the interactive example", () => {
    const { container } = render(<CostBreakdownExample />)
    const firstBefore = container.querySelector("[data-label]")?.getAttribute("data-label")
    fireEvent.click(screen.getByRole("button", { name: "Sort by cost" }))
    const firstAfter = container.querySelector("[data-label]")?.getAttribute("data-label")
    expect(firstAfter).not.toBe(firstBefore)
    expect(firstAfter).toBe("gpt-5 · reasoning")
  })
})
