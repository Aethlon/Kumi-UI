import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CapacityBar } from "./capacity-bar"
import { CapacityBarExample } from "./examples/capacity-bar"

describe("CapacityBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<CapacityBar label="Storage" capacity={1000} segments={[{ label: "Used", value: 420 }, { label: "Reserved", value: 180, tone: "violet" }]} />)
    expect(screen.getByText("Storage")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("600")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Storage")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<CapacityBar label="Storage" capacity={1000} segments={[{ label: "Used", value: 420 }, { label: "Reserved", value: 180, tone: "violet" }]} />)
    expect(container.querySelector('[data-slot="capacity-bar"]')).toBeTruthy()
  })

  it("renders an empty state with no segments", () => {
    render(<CapacityBar label="Seats" capacity={40} segments={[]} />)
    expect(screen.getByText("No capacity allocated yet.")).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<CapacityBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
