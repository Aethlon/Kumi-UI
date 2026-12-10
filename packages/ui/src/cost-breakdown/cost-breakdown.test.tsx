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

  it("grows each bar on mount with a bounded stagger", () => {
    const { container } = render(
      <CostBreakdown
        items={[
          { label: "reasoning", cost: 3 },
          { label: "chat", cost: 1 },
        ]}
      />,
    )
    const fills = Array.from(container.querySelectorAll('[data-slot="cost-bar-fill"]')) as HTMLElement[]
    expect(fills[0]?.dataset.ready).toBe("true")
    expect(fills[0]?.style.width).toBe("100%")
    expect(parseFloat(fills[1]!.style.width)).toBeCloseTo(33.33, 1)
    expect(fills[0]?.style.transitionDelay).toBe("0ms")
    expect(fills[1]?.style.transitionDelay).toBe("40ms")
    expect(fills[0]?.className).toContain("motion-reduce:transition-none")

    const rows = Array.from(container.querySelectorAll("ul > li")) as HTMLElement[]
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
  })
})
