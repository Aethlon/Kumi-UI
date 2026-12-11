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
    const slot = container.querySelector('[data-slot="quality-gate-bar"]')
    expect(slot?.getAttribute("data-tone")).toBe("rose")
    expect(slot?.getAttribute("data-passed")).toBe("1")
    expect(slot?.getAttribute("data-failed")).toBe("1")
    expect(container.querySelector('li[data-status="fail"]')).toBeTruthy()
    expect(screen.getByText("Fail")).toBeTruthy()
  })

  it("renders an empty state with no gates", () => {
    render(<QualityGateBar label="Quality gates" gates={[]} />)
    expect(screen.getByText("No quality gates configured.")).toBeTruthy()
  })

  it("starts the living example at 2 of 4 and hands over on interaction", () => {
    const { container } = render(<QualityGateBarExample />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("2")
    expect(container.querySelector('li[data-status="fail"]')).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("2")
  })
})
