import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { SignalCard } from "./signal-card"
import { signalCardVariants } from "./signal-card.variants"

afterEach(cleanup)

const DATA = [240, 228, 221, 210, 205, 198, 192, 184]

describe("SignalCard", () => {
  it("renders label, value, status and sparkline", () => {
    const { container } = render(
      <SignalCard
        label="Checkout latency"
        value="184"
        unit="ms p95"
        delta={-8.2}
        invertDelta
        status="healthy"
        data={DATA}
        time="08:42"
      />,
    )
    expect(screen.getByText("Checkout latency")).toBeTruthy()
    expect(screen.getByText("184")).toBeTruthy()
    expect(screen.getByText("Healthy")).toBeTruthy()
    expect(screen.getByText("-8.2%")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
    const card = container.querySelector('[data-slot="signal-card"]')
    expect(card?.getAttribute("data-status")).toBe("healthy")
    expect(card?.getAttribute("data-direction")).toBe("down")
  })

  it("inverts delta polarity when invertDelta is set", () => {
    const { container } = render(
      <SignalCard label="Errors" value="12" delta={-5} invertDelta status="healthy" />,
    )
    const delta = screen.getByText("-5%")
    expect(delta.className).toContain("text-rx-emerald")
    expect(container.querySelector('[data-slot="signal-card"]')).toBeTruthy()
  })

  it("omits the sparkline without a series", () => {
    const { container } = render(<SignalCard label="Errors" value="12" />)
    expect(container.querySelector('[data-slot="sparkline"]')).toBeNull()
    expect(screen.getByText("Neutral")).toBeTruthy()
  })

  it("signalCardVariants exposes the documented variants", () => {
    expect(signalCardVariants({ variant: "accent" })).toContain("border-brand/40")
    expect(signalCardVariants({ density: "compact" })).toContain("p-3")
  })
})
