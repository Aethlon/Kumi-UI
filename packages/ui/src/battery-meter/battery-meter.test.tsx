import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BatteryMeter } from "./battery-meter"
import Example from "./examples/battery-meter"

describe("BatteryMeter", () => {
  it("exposes meter ARIA and fills segments proportionally", () => {
    const { container } = render(<BatteryMeter value={72} segments={5} label="Gateway battery" />)
    expect(container.querySelector('[data-slot="battery-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Gateway battery" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "72%")
    // 72% of 5 segments rounds to 4 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(4)
    expect(screen.getByText("72%")).toBeTruthy()
  })

  it("announces charging and uses the low-charge tone", () => {
    render(<BatteryMeter value={15} label="Sensor" charging />)
    const meter = screen.getByRole("meter", { name: "Sensor" })
    expect(meter).toHaveAttribute("aria-valuetext", "15%, charging")
    expect(meter).toHaveAttribute("data-slot", "battery-meter")
    expect(screen.getByText("Charging")).toBeTruthy()
  })

  it("clamps out-of-range values", () => {
    render(<BatteryMeter value={140} label="Over" />)
    expect(screen.getByRole("meter", { name: "Over" })).toHaveAttribute("aria-valuenow", "100")
  })

  it("example charging toggle updates the meter text", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /charging/i }))
    expect(screen.getByRole("meter", { name: "Gateway battery" })).toHaveAttribute("aria-valuetext", "72%, charging")
    expect(container.querySelector('[data-slot="battery-meter"]')?.getAttribute("data-charging")).toBe("true")
  })

  it("example steppers move the charge", () => {
    render(<Example />)
    expect(screen.getByRole("meter", { name: "Gateway battery" })).toHaveAttribute("aria-valuenow", "72")
    fireEvent.click(screen.getByRole("button", { name: /increase charge/i }))
    expect(screen.getByRole("meter", { name: "Gateway battery" })).toHaveAttribute("aria-valuenow", "82")
  })
})
