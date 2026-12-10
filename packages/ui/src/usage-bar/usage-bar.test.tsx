import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UsageBar } from "./usage-bar"
import { UsageBarExample } from "./examples/usage-bar"

describe("UsageBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<UsageBar label="API requests" value={640} max={1000} unit="requests" />)
    expect(screen.getByText("API requests")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("640")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("API requests")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<UsageBar label="API requests" value={640} max={1000} unit="requests" />)
    expect(container.querySelector('[data-slot="usage-bar"]')).toBeTruthy()
  })

  it("turns amber past the warning threshold", () => {
    const { container } = render(<UsageBar label="API requests" value={920} max={1000} />)
    expect(container.querySelector('[data-slot="usage-bar"]')?.getAttribute("data-tone")).toBe("amber")
  })

  it("updates the meter from the interactive example", () => {
    render(<UsageBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
