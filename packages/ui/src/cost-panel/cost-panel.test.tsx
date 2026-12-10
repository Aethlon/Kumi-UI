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

  it("animates state changes with eased, reduced-motion-safe transitions", () => {
    const { container, rerender } = render(<CostPanel totalCost={4} budget={8} calls={10} />)
    const fill = container.querySelector('[data-part="budget-fill"]') as HTMLElement
    expect(fill.className).toContain("transition-[width,background-color]")
    expect(fill.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByText("$4.00").className).toContain("s02-item-in")

    rerender(<CostPanel totalCost={7} budget={8} calls={10} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("88")
    expect(screen.getByText("88% OF BUDGET")).toBeTruthy()
    expect(screen.getByText("$7.00")).toBeTruthy()
  })
})
