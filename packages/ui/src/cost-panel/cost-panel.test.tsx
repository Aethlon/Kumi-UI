import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CostPanel } from "./cost-panel"
import { CostPanelExample } from "./examples/cost-panel"

describe("CostPanel", () => {
  it("renders the formatted total and call stats", () => {
    const { container } = render(<CostPanel totalCost={5.2} calls={1240} tokens={1041600} />)
    expect(screen.getByText("$5.20")).toBeTruthy()
    expect(screen.getByText("1,240")).toBeTruthy()
    expect(container.querySelector('[data-slot="cost-panel"]')).toBeTruthy()
  })

  it("exposes the budget bar with percent values", () => {
    render(<CostPanel totalCost={6.4} budget={8} />)
    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("80")
    expect(bar.getAttribute("aria-valuetext")).toContain("80%")
    expect(screen.getByText("80% OF BUDGET")).toBeTruthy()
  })

  it("updates the total from the interactive example", () => {
    render(<CostPanelExample />)
    const before = screen.getByRole("progressbar").getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase calls" }))
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).not.toBe(before)
  })
})
