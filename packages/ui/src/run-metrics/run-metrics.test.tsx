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
})
