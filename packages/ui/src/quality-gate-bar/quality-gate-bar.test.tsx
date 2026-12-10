import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { QualityGateBar } from "./quality-gate-bar"
import { QualityGateBarExample } from "./examples/quality-gate-bar"

describe("QualityGateBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<QualityGateBar label="Quality gates" gates={[{ id: "unit", label: "Unit tests", status: "pass" }, { id: "a11y", label: "A11y scan", status: "fail" }]} />)
    expect(screen.getByText("Quality gates")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1")
    expect(meter.getAttribute("aria-valuemax")).toBe("2")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Quality gates")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<QualityGateBar label="Quality gates" gates={[{ id: "unit", label: "Unit tests", status: "pass" }, { id: "a11y", label: "A11y scan", status: "fail" }]} />)
    expect(container.querySelector('[data-slot="quality-gate-bar"]')).toBeTruthy()
  })

  it("turns rose when a gate fails and lists gate states", () => {
    const { container } = render(<QualityGateBar label="Quality gates" gates={[{ id: "a", label: "Unit tests", status: "pass" }, { id: "b", label: "A11y scan", status: "fail" }]} />)
    expect(container.querySelector('[data-slot="quality-gate-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Fail")).toBeTruthy()
  })

  it("renders an empty state with no gates", () => {
    render(<QualityGateBar label="Quality gates" gates={[]} />)
    expect(screen.getByText("No quality gates configured.")).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<QualityGateBarExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
