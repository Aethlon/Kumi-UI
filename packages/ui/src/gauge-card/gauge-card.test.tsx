import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { GaugeCard } from "./gauge-card"
import Example from "./examples/gauge-card"

describe("GaugeCard", () => {
  it("maps the raw value onto the gauge meter percentage", () => {
    const { container } = render(
      <GaugeCard label="P95 latency" value={144} min={0} max={200} unit="ms" rows={[{ label: "Budget", value: "200ms" }]} />,
    )
    expect(container.querySelector('[data-slot="gauge-card"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "P95 latency" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(screen.getByText("Budget")).toBeTruthy()
    expect(screen.getByText("200ms")).toBeTruthy()
  })

  it("clamps out-of-range values", () => {
    render(<GaugeCard label="Load" value={250} min={0} max={200} />)
    expect(screen.getByRole("meter", { name: "Load" })).toHaveAttribute("aria-valuenow", "100")
  })

  it("example is a living loop that hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    expect(screen.getByRole("meter", { name: "P95 latency" })).toHaveAttribute("aria-valuenow", "72")
    expect(screen.getByRole("meter", { name: "P95 latency" })).toHaveAttribute("aria-valuetext", "72%")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
