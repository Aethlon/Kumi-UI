import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PlanVsActual } from "./plan-vs-actual"
import Example from "./examples/plan-vs-actual"

const STEPS = [
  { id: "1", label: "Index", plannedSeconds: 10, actualSeconds: 12 },
  { id: "2", label: "Build", plannedSeconds: 20, actualSeconds: 15 },
]

describe("PlanVsActual", () => {
  it("renders one meter per step with printed values", () => {
    render(<PlanVsActual steps={STEPS} />)
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0].getAttribute("aria-valuenow")).toBe("12")
    expect(meters[0].getAttribute("aria-valuetext")).toContain("12 seconds actual")
    expect(screen.getByText(/3s ahead/)).toBeTruthy()
    expect(screen.getByText(/12s \/ 10s · OVER/)).toBeTruthy()
  })

  it("grows bars from zero once mounted with an eased width tween", () => {
    const { container } = render(<PlanVsActual steps={STEPS} />)
    const bars = container.querySelectorAll('[role="meter"] > div')
    const actual = bars[1] as HTMLElement
    expect(actual.className).toContain("transition-[width,background-color]")
    expect(actual.className).toContain("ease-[var(--ease-smooth)]")
    expect(actual.style.width).toBe("60%")
  })

  it("marks overrun rows", () => {
    const { container } = render(<PlanVsActual steps={STEPS} />)
    expect(container.querySelectorAll("[data-overrun]")).toHaveLength(1)
  })

  it("re-measures from the interactive example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Show on-plan run" }))
    expect(screen.getByText("Actuals match plan")).toBeTruthy()
    expect(screen.queryByText(/· OVER/)).toBeNull()
  })
})
