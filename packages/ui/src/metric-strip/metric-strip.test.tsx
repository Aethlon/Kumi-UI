import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { MetricStrip } from "./metric-strip"

const METRICS = [
  { id: "sessions", label: "Sessions", value: 12849, delta: 12.4 },
  { id: "p95", label: "p95 latency", value: 184, unit: "ms", delta: -2.1 },
  { id: "uptime", label: "Uptime", value: 99.98, unit: "%" },
]

afterEach(cleanup)

describe("MetricStrip", () => {
  it("renders divided cells with grouped values and signed deltas", () => {
    const { container } = render(<MetricStrip metrics={METRICS} />)
    expect(container.querySelector('[data-slot="metric-strip"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-metric-strip-cell]").length).toBe(3)
    expect(screen.getByText("Sessions")).toBeTruthy()
    expect(screen.getByText("12,849")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    expect(screen.getByText("-2.1%")).toBeTruthy()
    expect(screen.getByText("99.98")).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<MetricStrip metrics={[]} emptyLabel="Nothing to summarise." />)
    expect(screen.getByText("Nothing to summarise.")).toBeTruthy()
  })
})

describe("MetricStrip example", () => {
  it("switches between today and yesterday", async () => {
    const { default: Example } = await import("./examples/metric-strip")
    render(<Example />)
    expect(screen.getByText("12,849")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show yesterday" }))
    expect(screen.getByText("11,432")).toBeTruthy()
  })
})
