import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolBudgetBar } from "./tool-budget-bar"
import { ToolBudgetBarExample } from "./examples/tool-budget-bar"

describe("ToolBudgetBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<ToolBudgetBar label="Tool budget" used={6400} limit={10000} />)
    expect(screen.getByText("Tool budget")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("6400")
    expect(meter.getAttribute("aria-valuemax")).toBe("10000")
    expect(meter.getAttribute("aria-valuetext")).toContain("64%")
    expect(screen.getByText(/WITHIN BUDGET/)).toBeTruthy()
  })

  it("turns rose and reports the overspend past the limit", () => {
    const { container } = render(<ToolBudgetBar used={1200} limit={1000} unitLabel="calls" />)
    expect(container.querySelector('[data-slot="tool-budget-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText(/OVER BY 200 CALLS/)).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<ToolBudgetBarExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase usage" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
