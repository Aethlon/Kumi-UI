import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CounterCard } from "./counter-card"
import Example from "./examples/counter-card"

describe("CounterCard", () => {
  it("renders label, animated value, and a positive delta pill", () => {
    const { container } = render(<CounterCard label="Active runs" value={1284} delta={28.4} />)
    expect(container.querySelector('[data-slot="counter-card"]')).toBeTruthy()
    expect(screen.getByText("Active runs")).toBeTruthy()
    // Reduced-motion stub in tests/setup settles CountUp on the final value.
    expect(screen.getByText("1284")).toBeTruthy()
    expect(screen.getByText("+28.4%")).toBeTruthy()
  })

  it("renders a negative delta when invertTrend makes a drop good", () => {
    render(<CounterCard label="Latency" value={120} delta={-12} invertTrend suffix="ms" />)
    expect(screen.getByText("-12%")).toBeTruthy()
    expect(screen.getByText("120")).toBeTruthy()
    expect(screen.getByText("ms")).toBeTruthy()
  })

  it("omits the delta pill when delta is not given", () => {
    render(<CounterCard label="Runs" value={42} />)
    expect(screen.queryByText(/%/)).toBeNull()
  })

  it("example steppers move the value and recompute the delta", () => {
    render(<Example />)
    expect(screen.getByText("1284")).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button")[1] as HTMLElement)
    expect(screen.getByText("1534")).toBeTruthy()
  })
})
