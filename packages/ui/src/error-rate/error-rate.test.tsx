import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ErrorRate } from "./error-rate"

const SPIKES = [0, 0.2, 2.31, 1, 0.5, 0]

describe("ErrorRate", () => {
  it("renders the headline with trimmed two-decimal formatting", () => {
    render(<ErrorRate value={0.04} points={SPIKES} />)
    expect(screen.getByText("0.04")).toBeTruthy()
    // 1.5 stays "1.5" (trimmed), not "1.50".
    render(<ErrorRate value={1.5} points={SPIKES} />)
    expect(screen.getByText("1.5")).toBeTruthy()
  })

  it("honours a custom formatValue for the headline", () => {
    render(<ErrorRate value={2} points={SPIKES} formatValue={(n) => n.toFixed(1)} />)
    expect(screen.getByText("2.0")).toBeTruthy()
  })

  it("renders label and scope", () => {
    render(<ErrorRate value={0.04} points={SPIKES} label="Checkout errors" scopeLabel="502" />)
    expect(screen.getByText("Checkout errors")).toBeTruthy()
    expect(screen.getByText("502")).toBeTruthy()
  })

  it("paints a rose bar for every point at or above threshold only", () => {
    const { container } = render(<ErrorRate value={0.04} points={SPIKES} threshold={1} />)
    const breachBars = container.querySelectorAll('[data-tone="breach"]')
    // 2.31 and 1 are >= 1; 0.2 and 0.5 stay ticks.
    expect(breachBars.length).toBe(2)
    breachBars.forEach((bar) => expect(bar.classList.contains("bg-rx-rose")).toBe(true))
    expect(container.querySelectorAll('[data-tone="tick"]').length).toBe(2)
    expect(container.querySelectorAll('[data-tone="empty"]').length).toBe(2)
  })

  it("shows the dashed threshold line and its label", () => {
    const { container } = render(<ErrorRate value={0.04} points={SPIKES} threshold={1} />)
    expect(container.querySelector("[data-slot-threshold]")).toBeTruthy()
    expect(screen.getByText("1%")).toBeTruthy()
  })

  it("computes breaches in the caption when the prop is omitted", () => {
    render(<ErrorRate value={0.04} points={SPIKES} threshold={1} />)
    expect(screen.getByText("Above 1% in 2 periods")).toBeTruthy()
  })

  it("uses the breaches prop in the caption when provided", () => {
    render(<ErrorRate value={0.04} points={SPIKES} threshold={1} breaches={11} />)
    expect(screen.getByText("Above 1% in 11 periods")).toBeTruthy()
  })

  it("shows a hover tooltip and crosshair for the hovered period", () => {
    const { container } = render(<ErrorRate value={0.04} points={SPIKES} threshold={1} windowMinutes={60} />)
    const column = container.querySelector('[data-index="2"]')
    expect(column).toBeTruthy()
    fireEvent.mouseEnter(column as Element)
    // Index 2 of 6 points across 60m is 36m ago; tooltip is fixed two decimals.
    expect(screen.getByText("2.31% errors · 36m ago")).toBeTruthy()
    expect(container.querySelector("[data-crosshair]")).toBeTruthy()
    expect(container.querySelector("[data-slot-tooltip]")).toBeTruthy()
  })

  it("scrubs with keyboard arrows, Home and End", () => {
    const { container } = render(<ErrorRate value={0.04} points={SPIKES} threshold={1} />)
    const chart = screen.getByRole("img", { name: /Error rate: 0\.04%/ })
    fireEvent.keyDown(chart, { key: "ArrowRight" })
    expect(screen.getByText(/errors ·/)).toBeTruthy()
    expect(chart.getAttribute("data-active-index")).toBe("0")
    fireEvent.keyDown(chart, { key: "ArrowRight" })
    expect(chart.getAttribute("data-active-index")).toBe("1")
    fireEvent.keyDown(chart, { key: "End" })
    expect(chart.getAttribute("data-active-index")).toBe("5")
    expect(screen.getByText("0.00% errors · now")).toBeTruthy()
    fireEvent.keyDown(chart, { key: "Home" })
    expect(chart.getAttribute("data-active-index")).toBe("0")
    expect(container.querySelector("[data-crosshair]")).toBeTruthy()
  })

  it("exposes an img summary with breach count and peak", () => {
    render(<ErrorRate value={0.04} points={SPIKES} threshold={1} />)
    const chart = screen.getByRole("img", { name: /2 of 6 periods above 1%/ })
    expect(chart.getAttribute("aria-label")).toMatch(/peak 2\.31%/)
  })

  it("renders the axis labels from the window", () => {
    render(<ErrorRate value={0.04} points={SPIKES} windowMinutes={90} />)
    expect(screen.getByText("90m ago")).toBeTruthy()
    expect(screen.getByText("now")).toBeTruthy()
  })

  it("renders the card with no bars when points is empty", () => {
    const { container } = render(<ErrorRate value={0} points={[]} />)
    expect(container.querySelector('[data-slot="error-rate"]')).toBeTruthy()
    expect(screen.getByText("0")).toBeTruthy()
    expect(screen.getByText("Above 1% in 0 periods")).toBeTruthy()
    expect(container.querySelector('[data-tone="breach"]')).toBeNull()
    expect(container.querySelector("[data-slot-threshold]")).toBeNull()
    expect(screen.getByText("60m ago")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ErrorRate value={0.04} points={SPIKES} />)
    expect(container.querySelector('[data-slot="error-rate"]')).toBeTruthy()
  })
})
