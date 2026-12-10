import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Thermometer } from "./thermometer"
import Example from "./examples/thermometer"

describe("Thermometer", () => {
  it("exposes meter ARIA in real units and fills by range", () => {
    const { container } = render(<Thermometer value={20} min={-10} max={50} label="Ambient" />)
    expect(container.querySelector('[data-slot="thermometer"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Ambient" })
    expect(meter).toHaveAttribute("aria-valuenow", "20")
    expect(meter).toHaveAttribute("aria-valuemin", "-10")
    expect(meter).toHaveAttribute("aria-valuemax", "50")
    expect(meter).toHaveAttribute("aria-valuetext", "20°C")
    // 20 is halfway between -10 and 50.
    expect(container.querySelector("[data-thermometer-tube] > div")).toHaveAttribute("style", expect.stringContaining("height: 50%"))
  })

  it("clamps and escalates the auto tone when hot", () => {
    render(<Thermometer value={99} label="Ambient" />)
    const meter = screen.getByRole("meter", { name: "Ambient" })
    expect(meter).toHaveAttribute("aria-valuenow", "50")
    expect(meter).toHaveAttribute("data-tone", "rose")
  })

  it("example steppers move the temperature", () => {
    render(<Example />)
    expect(screen.getByRole("meter", { name: "Ambient" })).toHaveAttribute("aria-valuenow", "21.5")
    fireEvent.click(screen.getByRole("button", { name: /increase temperature/i }))
    expect(screen.getByRole("meter", { name: "Ambient" })).toHaveAttribute("aria-valuenow", "22.5")
  })
})
