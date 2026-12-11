import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RateLimitPlanner } from "./rate-limit-planner"
import Example from "./examples/rate-limit-planner"

const HOURS = [
  { label: "09", planned: 17400, limit: 20000 },
  { label: "12", planned: 22800, limit: 20000 },
  { label: "15", planned: 19600, limit: 20000 },
]

describe("RateLimitPlanner", () => {
  it("renders the peak readout and flags hours over the limit", () => {
    const { container } = render(<RateLimitPlanner hours={HOURS} />)
    expect(container.querySelector('[data-slot="rate-limit-planner"]')).toBeTruthy()
    expect(screen.getByText(/PEAK/)).toBeTruthy()
    expect(screen.getByText(/22\.8K/)).toBeTruthy()
    expect(screen.getByText(/1H OVER/)).toBeTruthy()
  })

  it("shows the multiplier slider when adjustable", () => {
    const { container } = render(<RateLimitPlanner hours={HOURS} adjustable />)
    expect(container.querySelector('[data-slot="slider"]')).toBeTruthy()
    expect(container.querySelector('input[type="range"]')).toBeTruthy()
    expect(screen.getByText(/×1\.00/)).toBeTruthy()
  })

  it("hides the slider when not adjustable", () => {
    const { container } = render(<RateLimitPlanner hours={HOURS} adjustable={false} />)
    expect(container.querySelector('[data-slot="slider"]')).toBeNull()
  })

  it("renders the empty state without hours", () => {
    render(<RateLimitPlanner hours={[]} />)
    expect(screen.getByText("No hours planned.")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
