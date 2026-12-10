import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThroughputBar } from "./throughput-bar"
import { ThroughputBarExample } from "./examples/throughput-bar"

describe("ThroughputBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<ThroughputBar label="Requests" value={1240} max={2000} delta={8} />)
    expect(screen.getByText("Requests")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1240")
    expect(meter.getAttribute("aria-valuemax")).toBe("2000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Requests")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ThroughputBar label="Requests" value={1240} max={2000} delta={8} />)
    expect(container.querySelector('[data-slot="throughput-bar"]')).toBeTruthy()
  })

  it("shows the saturation caption", () => {
    render(<ThroughputBar label="Requests" value={100} max={2000} />)
    expect(screen.getByText("SATURATION 80%")).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<ThroughputBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
