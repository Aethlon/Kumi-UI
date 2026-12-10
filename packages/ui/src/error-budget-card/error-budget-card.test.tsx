import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ErrorBudgetCard } from "./error-budget-card"
import { ErrorBudgetCardExample } from "./examples/error-budget-card"

describe("ErrorBudgetCard", () => {
  it("renders remaining budget on a meter", () => {
    render(<ErrorBudgetCard label="Checkout error budget" remainingPercent={62} totalMinutes={432} resetLabel="RESETS IN 6D" />)
    const meter = screen.getByRole("meter", { name: /Checkout error budget remaining/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("62")
    expect(screen.getByText("38% CONSUMED")).toBeTruthy()
    expect(screen.getByText(/MIN LEFT/)).toBeTruthy()
  })

  it("exposes a data-slot with a rose tone when nearly spent", () => {
    const { container } = render(<ErrorBudgetCard remainingPercent={5} />)
    expect(container.querySelector('[data-slot="error-budget-card"]')?.getAttribute("data-tone")).toBe("rose")
  })

  it("burns into amber from the interactive example", () => {
    const { container } = render(<ErrorBudgetCardExample />)
    for (let i = 0; i < 4; i += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Decrease value" }))
    }
    const root = container.querySelector('[data-slot="error-budget-card"]')
    expect(root?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText("78% CONSUMED")).toBeTruthy()
  })
})
