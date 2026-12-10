import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatencyBar } from "./latency-bar"
import { LatencyBarExample } from "./examples/latency-bar"

describe("LatencyBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<LatencyBar label="p95 latency" valueMs={180} budgetMs={250} />)
    expect(screen.getByText("p95 latency")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("180")
    expect(meter.getAttribute("aria-valuemax")).toBe("250")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("p95 latency")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LatencyBar label="p95 latency" valueMs={180} budgetMs={250} />)
    expect(container.querySelector('[data-slot="latency-bar"]')).toBeTruthy()
  })

  it("turns rose when over budget and expands the scale", () => {
    const { container } = render(<LatencyBar label="p95 latency" valueMs={320} budgetMs={250} />)
    expect(container.querySelector('[data-slot="latency-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByRole("meter").getAttribute("aria-valuemax")).toBe("320")
  })

  it("updates the meter from the interactive example", () => {
    render(<LatencyBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
