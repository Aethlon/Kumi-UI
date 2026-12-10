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
    expect(screen.getByRole("status").textContent).toContain("40% of visits")
  })

  it("hides drop-off rows when showDropOff is false", () => {
    render(<FunnelMetrics label="Activation funnel" stages={STAGES} showDropOff={false} />)
    expect(screen.queryByText(/dropped/)).toBeNull()
    expect(screen.getByText("40% of top")).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<FunnelMetrics label="Activation funnel" stages={[]} />)
    expect(screen.getByText("No funnel stages yet.")).toBeTruthy()
  })

  it("renders its interactive example and toggles drop-off", () => {
    render(<Example />)
    expect(screen.getByText("5.3% visit-to-paid")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Drop-off shown" }))
    expect(screen.getByRole("button", { name: "Drop-off hidden" })).toBeTruthy()
    expect(screen.queryByText(/dropped/)).toBeNull()
  })
})
