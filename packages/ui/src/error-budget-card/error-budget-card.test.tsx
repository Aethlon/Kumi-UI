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
    expect(screen.getByText("Within budget")).toBeTruthy()
  })

  it("exposes a data-slot with a rose tone and printed word when nearly spent", () => {
    const { container } = render(<ErrorBudgetCard remainingPercent={5} />)
    expect(container.querySelector('[data-slot="error-budget-card"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Budget critical")).toBeTruthy()
  })

  it("burns into amber when the remaining budget drops", () => {
    const { rerender } = render(<ErrorBudgetCard label="Checkout error budget" remainingPercent={62} totalMinutes={432} />)
    rerender(<ErrorBudgetCard label="Checkout error budget" remainingPercent={18} totalMinutes={432} />)
    const root = screen.getByRole("meter", { name: /Checkout error budget remaining/ }).closest('[data-slot="error-budget-card"]')
    expect(root?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText("82% CONSUMED")).toBeTruthy()
    expect(screen.getByText("Low budget")).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<ErrorBudgetCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
