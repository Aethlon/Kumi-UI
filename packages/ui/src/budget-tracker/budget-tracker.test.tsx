import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BudgetTracker } from "./budget-tracker"

describe("budget-tracker", () => {
  it("renders spend, limit, percent and the pacing readout", () => {
    const { container } = render(
      <BudgetTracker spent={640} limit={1000} elapsedPercent={62} />,
    )
    const root = container.querySelector('[data-slot="budget-tracker"]')!
    expect(root.getAttribute("data-percent")).toBe("64")
    expect(root.getAttribute("data-pacing")).toBe("on-pace")
    expect(screen.getByText("$640")).toBeTruthy()
    expect(screen.getByText(/of \$1,000/)).toBeTruthy()
    expect(screen.getAllByText("On pace").length).toBeGreaterThan(0)
    expect(screen.getByRole("meter")).toBeTruthy()
  })

  it("moves to the amber tone and ahead pacing past the warning line", () => {
    const { container } = render(
      <BudgetTracker spent={850} limit={1000} elapsedPercent={62} warningAt={80} />,
    )
    const root = container.querySelector('[data-slot="budget-tracker"]')!
    expect(root.getAttribute("data-tone")).toBe("amber")
    expect(root.getAttribute("data-pacing")).toBe("ahead")
    expect(screen.getAllByText("Ahead of pace").length).toBeGreaterThan(0)
  })

  it("reports an over-budget state with a negative remainder", () => {
    const { container } = render(<BudgetTracker spent={1100} limit={1000} />)
    const root = container.querySelector('[data-slot="budget-tracker"]')!
    expect(root.getAttribute("data-tone")).toBe("rose")
    expect(root.getAttribute("data-pacing")).toBe("over")
    expect(screen.getAllByText("Over budget").length).toBeGreaterThan(0)
    expect(screen.getByText("−$100")).toBeTruthy()
  })

  it("re-pops changed numbers instead of swapping them silently", () => {
    const { container, rerender } = render(<BudgetTracker spent={400} limit={1000} />)
    const percent = () => Array.from(container.querySelectorAll(".s02-pop-in")).map((n) => n.textContent)
    expect(percent().some((text) => text?.includes("40%"))).toBe(true)

    rerender(<BudgetTracker spent={600} limit={1000} />)
    expect(percent().some((text) => text?.includes("60%"))).toBe(true)
    expect(container.querySelector('[data-slot="budget-tracker"]')?.getAttribute("data-percent")).toBe("60")
  })

  it("keeps markers and stat cells in transition states", () => {
    const { container } = render(<BudgetTracker spent={640} limit={1000} />)
    expect(container.querySelector("dl")?.className).toContain("s02-list-in")
    expect(container.querySelectorAll('[class*="transition-[left]"]')).toHaveLength(2)
  })
})
