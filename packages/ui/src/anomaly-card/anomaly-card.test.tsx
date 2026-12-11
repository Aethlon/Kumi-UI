import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AnomalyCard } from "./anomaly-card"
import { anomalyCardVariants } from "./anomaly-card.variants"

afterEach(cleanup)

const DATA = [300, 315, 340, 330, 365, 410, 445, 486]

describe("AnomalyCard", () => {
  it("renders the tone banner with signed deviation", () => {
    const { container } = render(
      <AnomalyCard
        title="Checkout latency above baseline"
        tone="warning"
        observed="486 ms"
        expected="352 ms"
        deviationPercent={38.2}
        data={DATA}
        time="08:42"
      />,
    )
    expect(screen.getByText(/anomaly detected/i)).toBeTruthy()
    expect(screen.getByText(/\+38\.2% vs expected/i)).toBeTruthy()
    expect(screen.getByText("486 ms")).toBeTruthy()
    expect(screen.getByText("352 ms")).toBeTruthy()
    expect(screen.getByText("Warning")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
    const card = container.querySelector('[data-slot="anomaly-card"]')
    expect(card?.getAttribute("data-tone")).toBe("warning")
  })

  it("calls onAcknowledge", () => {
    const onAcknowledge = vi.fn()
    render(<AnomalyCard title="Latency spike" onAcknowledge={onAcknowledge} />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(onAcknowledge).toHaveBeenCalledTimes(1)
  })

  it("sizes the acknowledge control for touch", () => {
    render(<AnomalyCard title="Latency spike" onAcknowledge={() => {}} />)
    const button = screen.getByRole("button", { name: "Acknowledge" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
  })

  it("shows the acknowledged check state when acknowledged", () => {
    const { container } = render(
      <AnomalyCard title="Latency spike" acknowledged onAcknowledge={() => {}} />,
    )
    expect(screen.getByRole("button", { name: /Acknowledged/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(screen.queryByText("Warning")).toBeTruthy()
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("example acknowledges and hands over the loop", async () => {
    const { default: Example } = await import("./examples/anomaly-card")
    const { container } = render(<Example />)
    expect(screen.getByText("Checkout latency above baseline")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(screen.getByRole("button", { name: /Acknowledged/ })).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })

  it("omits the stats grid when no values are given", () => {
    render(<AnomalyCard title="Latency spike" />)
    expect(screen.queryByText("Expected")).toBeNull()
  })

  it("anomalyCardVariants exposes density treatments", () => {
    expect(anomalyCardVariants({ density: "compact" })).toContain("p-3")
    expect(anomalyCardVariants({ variant: "quiet" })).toContain("bg-background")
  })
})
