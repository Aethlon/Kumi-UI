import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RadialGauge } from "./radial-gauge"
import Example from "./examples/radial-gauge"

describe("RadialGauge", () => {
  it("exposes meter ARIA and renders ticks", () => {
    const { container } = render(<RadialGauge value={64} label="Throttle" ticks={10} />)
    expect(container.querySelector('[data-slot="radial-gauge"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Throttle" })
    expect(meter).toHaveAttribute("aria-valuenow", "64")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "64%")
    expect(screen.getByText("64")).toBeTruthy()
    // 11 major ticks for ticks=10
    expect(container.querySelectorAll("svg line").length).toBeGreaterThanOrEqual(11)
  })

  it("maps a custom unit and range, and clamps", () => {
    render(<RadialGauge value={120} min={0} max={100} label="Heat" unit="°C" />)
    const meter = screen.getByRole("meter", { name: "Heat" })
    expect(meter).toHaveAttribute("aria-valuenow", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "100°C")
  })

  it("auto tone escalates with percentage and prints the tone word", () => {
    const { rerender } = render(<RadialGauge value={40} label="Load" />)
    expect(screen.getByRole("meter", { name: "Load" })).toHaveAttribute("data-tone", "emerald")
    expect(screen.getByText("OK")).toBeTruthy()
    rerender(<RadialGauge value={90} label="Load" />)
    expect(screen.getByRole("meter", { name: "Load" })).toHaveAttribute("data-tone", "rose")
    expect(screen.getByText("Critical")).toBeTruthy()
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByRole("meter", { name: "Throttle" })).toHaveAttribute("aria-valuenow", "64")
    expect(screen.getByText("OK")).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("meter", { name: "Throttle" })).toHaveAttribute("aria-valuenow", "64")
  })
})
