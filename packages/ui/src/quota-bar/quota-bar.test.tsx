import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { QuotaBar } from "./quota-bar"
import { QuotaBarExample } from "./examples/quota-bar"

describe("QuotaBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<QuotaBar label="Requests / min" used={720} quota={1000} resetLabel="Resets each minute" />)
    expect(screen.getByText("Requests / min")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("720")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Requests / min")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<QuotaBar label="Requests / min" used={720} quota={1000} resetLabel="Resets each minute" />)
    expect(container.querySelector('[data-slot="quota-bar"]')).toBeTruthy()
  })

  it("shows the reset caption", () => {
    render(<QuotaBar label="Requests / min" used={10} quota={100} resetLabel="Resets each minute" />)
    expect(screen.getByText("Resets each minute")).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<QuotaBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
