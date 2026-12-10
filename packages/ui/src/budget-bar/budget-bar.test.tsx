import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BudgetBar } from "./budget-bar"
import { BudgetBarExample } from "./examples/budget-bar"

describe("BudgetBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<BudgetBar label="Monthly budget" spent={820} budget={1200} />)
    expect(screen.getByText("Monthly budget")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("820")
    expect(meter.getAttribute("aria-valuemax")).toBe("1200")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Monthly budget")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<BudgetBar label="Monthly budget" spent={820} budget={1200} />)
    expect(container.querySelector('[data-slot="budget-bar"]')).toBeTruthy()
  })

  it("turns amber past the warning threshold", () => {
    const { container } = render(<BudgetBar label="Monthly budget" spent={1100} budget={1200} />)
    expect(container.querySelector('[data-slot="budget-bar"]')?.getAttribute("data-tone")).toBe("amber")
  })

  it("updates the meter from the interactive example", () => {
    render(<BudgetBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
