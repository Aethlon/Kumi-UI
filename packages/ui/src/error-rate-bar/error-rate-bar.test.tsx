import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ErrorRateBar } from "./error-rate-bar"
import { ErrorRateBarExample } from "./examples/error-rate-bar"

describe("ErrorRateBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<ErrorRateBar label="Error rate" rate={0.42} threshold={1} errors={21} total={5000} />)
    expect(screen.getByText("Error rate")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("0.42")
    expect(meter.getAttribute("aria-valuemax")).toBe("4")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Error rate")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ErrorRateBar label="Error rate" rate={0.42} threshold={1} errors={21} total={5000} />)
    expect(container.querySelector('[data-slot="error-rate-bar"]')).toBeTruthy()
  })

  it("turns rose over the threshold", () => {
    const { container } = render(<ErrorRateBar label="Error rate" rate={1.4} threshold={1} />)
    expect(container.querySelector('[data-slot="error-rate-bar"]')?.getAttribute("data-tone")).toBe("rose")
  })

  it("tweens the fill with an eased smooth transition and pairs tone with a dot", () => {
    const { container } = render(<ErrorRateBar label="Error rate" rate={0.42} threshold={1} errors={21} total={5000} />)
    const indicator = container.querySelector('[data-slot="progress-indicator"]')
    expect(indicator?.className).toContain("duration-500")
    expect(indicator?.className).toContain("ease-[var(--ease-smooth)]")
    expect(container.querySelector('[data-tone-dot="brand"]')).toBeTruthy()
    expect(screen.getByText(/21 ERRORS/)).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<ErrorRateBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
