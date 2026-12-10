import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LevelMeter } from "./level-meter"
import Example from "./examples/level-meter"

describe("LevelMeter", () => {
  it("exposes meter ARIA and fills segments proportionally", () => {
    const { container } = render(<LevelMeter value={58} segments={12} label="Input level" />)
    expect(container.querySelector('[data-slot="level-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Input level" })
    expect(meter).toHaveAttribute("aria-valuenow", "58")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "58%")
    // 58% of 12 segments rounds to 7 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(7)
  })

  it("clamps out-of-range values", () => {
    render(<LevelMeter value={-5} label="Quiet" />)
    expect(screen.getByRole("meter", { name: "Quiet" })).toHaveAttribute("aria-valuenow", "0")
  })

  it("example steppers move the level", () => {
    render(<Example />)
    expect(screen.getByRole("meter", { name: "Input level" })).toHaveAttribute("aria-valuenow", "58")
    fireEvent.click(screen.getByRole("button", { name: /increase level/i }))
    expect(screen.getByRole("meter", { name: "Input level" })).toHaveAttribute("aria-valuenow", "68")
  })
})
