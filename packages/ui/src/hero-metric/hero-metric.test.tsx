import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HeroMetric } from "./hero-metric"

afterEach(cleanup)

describe("HeroMetric", () => {
  it("renders value, delta and the composed sparkline", () => {
    const { container } = render(
      <HeroMetric
        label="Runs per hour"
        value={12849}
        unit="runs"
        delta={18.2}
        data={[4, 7, 5, 9, 6, 11, 8, 12]}
        caption="Above the 7-day average"
      />,
    )
    expect(container.querySelector('[data-slot="hero-metric"]')).toBeTruthy()
    expect(screen.getByText("12,849")).toBeTruthy()
    expect(screen.getByText("+18.2%")).toBeTruthy()
    expect(screen.getByText("Above the 7-day average")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
    expect(screen.getByRole("img", { name: "Runs per hour trend" })).toBeTruthy()
  })

  it("omits the sparkline and pill for empty data and zero delta", () => {
    const { container } = render(<HeroMetric label="Idle" value={0} delta={0} data={[]} />)
    expect(container.querySelector('[data-slot="sparkline"]')).toBeNull()
    expect(container.querySelector('[data-slot="hero-metric-delta"]')).toBeNull()
  })

  it("renders footer children", () => {
    render(
      <HeroMetric label="Throughput" value={42}>
        <button type="button">Details</button>
      </HeroMetric>,
    )
    expect(screen.getByRole("button", { name: "Details" })).toBeTruthy()
  })
})

describe("HeroMetric example", () => {
  it("toggles between growth and contraction readings", async () => {
    const { default: Example } = await import("./examples/hero-metric")
    render(<Example />)
    expect(screen.getByText("12,849")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show contraction" }))
    expect(screen.getByText("6,842")).toBeTruthy()
    expect(screen.getByText("-6.8%")).toBeTruthy()
  })
})
