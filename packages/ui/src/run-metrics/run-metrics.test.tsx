import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunMetrics } from "./run-metrics"
import { runMetricsVariants } from "./run-metrics.variants"
import Example from "./examples/run-metrics"

describe("RunMetrics", () => {
  it("derives a dotmatrix grid from scalar props", () => {
    render(<RunMetrics steps={12} tokens={48210} cost="$0.05" duration="01:48" />)
    expect(screen.getByText("12")).toBeTruthy()
    expect(screen.getByText("48,210")).toBeTruthy()
    expect(screen.getByText("$0.05")).toBeTruthy()
    expect(screen.getByText("01:48")).toBeTruthy()
  })

  it("renders explicit metrics and the empty state", () => {
    const { rerender } = render(<RunMetrics metrics={[{ label: "Queue", value: "3", detail: "waiting" }]} />)
    expect(screen.getByText("waiting")).toBeTruthy()
    rerender(<RunMetrics />)
    expect(screen.getByText(/No metrics captured/)).toBeTruthy()
  })

  it("supports the inset variant", () => {
    expect(runMetricsVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<RunMetrics variant="quiet" steps={1} />)
    expect(screen.getByText("Steps")).toBeTruthy()
  })

  it("example simulate-step button advances steps", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Simulate step/ }))
    expect(screen.getByText(/STEPS \/ 13/)).toBeTruthy()
    expect(screen.getByText("50,050")).toBeTruthy()
  })

  it("staggers the telemetry grid and re-keys values on change", () => {
    const { container, rerender } = render(<RunMetrics steps={12} />)
    const strip = container.querySelector('[data-slot="agent-telemetry-strip"]') as HTMLElement
    expect(strip.className).toContain("s02-list-in")

    const value = screen.getByText("12")
    expect(value.className).toContain("motion-safe:animate")
    expect(value.className).toContain("motion-reduce:animate-none")

    rerender(<RunMetrics steps={13} />)
    expect(screen.getByText("13")).toBeTruthy()
    expect(value.isConnected).toBe(false)
  })

  it("keeps the empty state on the same eased entrance", () => {
    render(<RunMetrics />)
    expect(screen.getByText(/No metrics captured/).className).toContain("motion-safe:animate")
  })
})
