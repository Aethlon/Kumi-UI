import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { MetricsRow } from "./metrics-row"

const METRICS = [
  { id: "latency", label: "p95 latency", value: 184, unit: "ms", delta: 2.1, status: "pass" as const, detail: "Budget 250 ms" },
  { id: "queue", label: "Queue depth", value: 128, status: "warn" as const },
  { id: "errors", label: "Errors", value: 3, status: "fail" as const },
]

afterEach(cleanup)

describe("MetricsRow", () => {
  it("renders divided rows with status words and deltas", () => {
    const { container } = render(<MetricsRow metrics={METRICS} />)
    expect(container.querySelector('[data-slot="metrics-row"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-metrics-row-item]").length).toBe(3)
    expect(screen.getByText("p95 latency")).toBeTruthy()
    expect(screen.getByText("Budget 250 ms")).toBeTruthy()
    expect(screen.getByText("Pass")).toBeTruthy()
    expect(screen.getByText("Warn")).toBeTruthy()
    expect(screen.getByText("Fail")).toBeTruthy()
    expect(screen.getByText("+2.1%")).toBeTruthy()
    expect(screen.getByText("184")).toBeTruthy()
  })

  it("breathes the fail dot and tags delta direction", () => {
    const { container } = render(<MetricsRow metrics={METRICS} />)
    const failDot = container.querySelector('[data-metrics-row-dot="fail"]')
    expect(failDot?.className).toContain("s02-breathe")
    expect(container.querySelector('[data-delta-direction="up"]')?.textContent).toContain("+2.1%")
  })

  it("shows the empty state", () => {
    render(<MetricsRow metrics={[]} emptyLabel="Nothing recorded." />)
    expect(screen.getByText("Nothing recorded.")).toBeTruthy()
  })
})

describe("MetricsRow example", () => {
  it("living example starts on today and hands over on interaction", async () => {
    const { default: Example } = await import("./examples/metrics-row")
    const { container } = render(<Example />)
    expect(screen.getByText("Queue depth")).toBeTruthy()
    expect(screen.getByText("TODAY")).toBeTruthy()
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("128")).toBeTruthy()
  })
})
