import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BudgetTracker } from "./budget-tracker"
import { BudgetTrackerExample } from "./examples/budget-tracker"

describe("BudgetTracker", () => {
  it("renders spend, limit, and meter values", () => {
    render(<BudgetTracker label="Agent spend" spent={760} limit={1000} elapsedPercent={62} />)
    expect(screen.getByText("Agent spend")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("760")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-label")).toBe("Agent spend")
    expect(meter.getAttribute("aria-valuetext")).toContain("ahead of pace")
  })

  it("exposes a data-slot and pace state", () => {
    const { container } = render(<BudgetTracker spent={1100} limit={1000} elapsedPercent={50} />)
    const slot = container.querySelector('[data-slot="budget-tracker"]')
    expect(slot).toBeTruthy()
    expect(slot?.getAttribute("data-pacing")).toBe("over")
    expect(slot?.getAttribute("data-tone")).toBe("rose")
  })

  it("turns amber past the warning threshold", () => {
    const { container } = render(<BudgetTracker spent={900} limit={1000} />)
    expect(container.querySelector('[data-slot="budget-tracker"]')?.getAttribute("data-tone")).toBe("amber")
  })

  it("updates spend from the interactive example", () => {
    render(<BudgetTrackerExample />)
    const before = screen.getByRole("meter").getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Add $50 spend" }))
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).not.toBe(before)
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("690")
  })
})
