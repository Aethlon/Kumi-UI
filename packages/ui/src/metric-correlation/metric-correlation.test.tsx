import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MetricCorrelation } from "./metric-correlation"
import { MetricCorrelationExample } from "./examples/metric-correlation"

describe("MetricCorrelation", () => {
  it("renders pairs with meter bars", () => {
    render(
      <MetricCorrelation
        pairs={[
          { id: "a", left: "alpha metric", right: "beta metric", r: 0.84 },
          { id: "b", left: "gamma metric", right: "delta metric", r: -0.2 },
        ]}
      />,
    )
    expect(screen.getByText("alpha metric")).toBeTruthy()
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("0.84")
    expect(meters[0]?.getAttribute("aria-valuemin")).toBe("-1")
    expect(meters[1]?.getAttribute("aria-valuenow")).toBe("-0.2")
  })

  it("exposes a data-slot", () => {
    const { container } = render(<MetricCorrelation />)
    expect(container.querySelector('[data-slot="metric-correlation"]')).toBeTruthy()
  })

  it("filters to negative pairs only", () => {
    render(<MetricCorrelation />)
    fireEvent.click(screen.getAllByRole("button", { name: "Negative" })[0] as HTMLElement)
    expect(screen.queryByText("throughput")).toBeTruthy()
    expect(screen.getAllByText("cache hit rate").length).toBeGreaterThan(0)
    // Positive-only pair label pair is gone: the strongest positive row used throughput as the left label.
    expect(screen.queryByRole("meter", { name: /throughput and CPU util/ })).toBeNull()
  })

  it("filters strongly correlated pairs from the example", () => {
    render(<MetricCorrelationExample />)
    fireEvent.click(screen.getAllByRole("button", { name: "Strong" })[0] as HTMLElement)
    expect(screen.getByText("+0.84")).toBeTruthy()
    expect(screen.queryByText("+0.28")).toBeNull()
  })

  it("marks the active filter and keeps chips at touch size", () => {
    const { container } = render(<MetricCorrelation />)
    const chip = screen.getByRole("button", { name: "Negative" })
    expect(chip.className).toContain("min-h-11")
    fireEvent.click(chip)
    expect(
      container.querySelector('[data-slot="metric-correlation"]')?.getAttribute("data-filter"),
    ).toBe("negative")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<MetricCorrelationExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/FILTER: ALL/i)).toBeTruthy()
  })
})
