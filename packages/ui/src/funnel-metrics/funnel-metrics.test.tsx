import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FunnelMetrics } from "./funnel-metrics"
import type { FunnelStageMetric } from "./funnel-metrics.types"
import Example from "./examples/funnel-metrics"

const STAGES: FunnelStageMetric[] = [
  { id: "visits", label: "Visits", value: 1000 },
  { id: "signups", label: "Signups", value: 400 },
  { id: "paid", label: "Paid", value: 100 },
]

afterEach(cleanup)

describe("FunnelMetrics", () => {
  it("renders share, conversion and drop-off as text", () => {
    render(<FunnelMetrics label="Activation funnel" stages={STAGES} />)
    expect(screen.getByText("10%")).toBeTruthy()
    expect(screen.getByText("-300 (75%)")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Paid, 100, 10% of top stage, 25% step conversion, 300 dropped/ }),
    ).toBeTruthy()
  })

  it("selects a stage and reports it", () => {
    const onSelect = vi.fn()
    render(<FunnelMetrics label="Activation funnel" stages={STAGES} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Signups, 400/ }))
    expect(onSelect).toHaveBeenCalledWith(STAGES[1], 1)
    const status = screen.getByRole("status")
    expect(status.textContent).toContain("40% of visits")
    expect(status.className).toContain("s02-pop-in")
  })

  it("hides drop-off rows when showDropOff is false", () => {
    render(<FunnelMetrics label="Activation funnel" stages={STAGES} showDropOff={false} />)
    expect(screen.queryByText(/dropped/)).toBeNull()
    expect(screen.getByText("40% of top")).toBeTruthy()
  })

  it("grows stage bars to their final widths on mount", () => {
    const { container } = render(<FunnelMetrics label="Activation funnel" stages={STAGES} />)
    const bars = container.querySelectorAll('[data-slot="funnel-metrics-bar"]')
    expect(bars.length).toBe(3)
    expect((bars[0] as HTMLElement).style.width).toBe("100%")
    expect((bars[1] as HTMLElement).style.width).toBe("40%")
    expect((bars[2] as HTMLElement).style.width).toBe("10%")
  })

  it("renders an empty state", () => {
    render(<FunnelMetrics label="Activation funnel" stages={[]} />)
    expect(screen.getByText("No funnel stages yet.")).toBeTruthy()
  })

  it("renders its living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    expect(screen.getByText("5.3%")).toBeTruthy()
    const visits = screen.getByRole("button", { name: /Visits, 12,000/ })
    expect(visits.getAttribute("aria-pressed")).toBe("true")

    const paid = screen.getByRole("button", { name: /Paid, 640/ })
    fireEvent.pointerDown(paid)
    fireEvent.click(paid)
    expect(paid.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("status").textContent).toContain("Paid:")
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
