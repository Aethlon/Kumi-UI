import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UtilizationBar } from "./utilization-bar"
import { UtilizationBarExample } from "./examples/utilization-bar"

describe("UtilizationBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<UtilizationBar label="CPU utilization" value={68} />)
    expect(screen.getByText("CPU utilization")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("68")
    expect(meter.getAttribute("aria-valuemax")).toBe("100")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("CPU utilization")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<UtilizationBar label="CPU utilization" value={68} />)
    expect(container.querySelector('[data-slot="utilization-bar"]')).toBeTruthy()
  })

  it("turns amber above the optimal band", () => {
    const { container } = render(<UtilizationBar label="CPU utilization" value={93} />)
    expect(container.querySelector('[data-slot="utilization-bar"]')?.getAttribute("data-tone")).toBe("amber")
  })

  it("updates the meter from the interactive example", () => {
    render(<UtilizationBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
