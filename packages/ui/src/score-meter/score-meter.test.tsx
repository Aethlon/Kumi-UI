import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScoreMeter } from "./score-meter"
import Example from "./examples/score-meter"

describe("ScoreMeter", () => {
  it("exposes meter ARIA with the grade in valuetext", () => {
    const { container } = render(<ScoreMeter value={72} label="Health score" segments={10} />)
    expect(container.querySelector('[data-slot="score-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Health score" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "72 of 100, Good")
    // 72% of 10 segments rounds to 7 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(7)
    expect(screen.getByText("Good")).toBeTruthy()
  })

  it("maps a custom range and clamps", () => {
    render(<ScoreMeter value={8} min={0} max={10} label="Rating" />)
    const meter = screen.getByRole("meter", { name: "Rating" })
    expect(meter).toHaveAttribute("aria-valuenow", "8")
    expect(meter).toHaveAttribute("aria-valuemax", "10")
    expect(meter).toHaveAttribute("aria-valuetext", "8 of 10, Strong")
  })

  it("example steppers move the score", () => {
    render(<Example />)
    expect(screen.getByRole("meter", { name: "Health score" })).toHaveAttribute("aria-valuenow", "72")
    fireEvent.click(screen.getByRole("button", { name: /increase score/i }))
    expect(screen.getByRole("meter", { name: "Health score" })).toHaveAttribute("aria-valuenow", "77")
  })
})
