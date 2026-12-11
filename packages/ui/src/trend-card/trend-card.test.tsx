import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { TrendCard } from "./trend-card"
import { trendCardVariants } from "./trend-card.variants"
import Example from "./examples/trend-card"

afterEach(cleanup)

const DATA = [900, 960, 1010, 1080, 1140, 1190, 1240, 1284]

describe("TrendCard", () => {
  it("renders direction, delta, value and sparkline", () => {
    const { container } = render(
      <TrendCard
        label="Active trials"
        value="1,284"
        unit="accounts"
        direction="up"
        deltaPercent={12.4}
        deltaLabel="vs last week"
        period="7D"
        data={DATA}
        time="08:42"
      />,
    )
    expect(screen.getByText("Active trials")).toBeTruthy()
    expect(screen.getByText("1,284")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    expect(screen.getByText("Trending up")).toBeTruthy()
    expect(screen.getByText("7D")).toBeTruthy()
    expect(screen.getByText(/vs last week/)).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
    const card = container.querySelector('[data-slot="trend-card"]')
    expect(card?.getAttribute("data-direction")).toBe("up")
  })

  it("derives direction from deltaPercent when omitted", () => {
    const { container } = render(
      <TrendCard label="Churn" value="2.1%" deltaPercent={-4.2} invert />,
    )
    const card = container.querySelector('[data-slot="trend-card"]')
    expect(card?.getAttribute("data-direction")).toBe("down")
    expect(screen.getByText("-4.2%").className).toContain("text-rx-emerald")
  })

  it("updates direction and delta tone on rerender", () => {
    const { container, rerender } = render(
      <TrendCard label="Active trials" value="1,284" direction="up" deltaPercent={12.4} />,
    )
    const card = container.querySelector('[data-slot="trend-card"]')
    expect(card?.getAttribute("data-direction")).toBe("up")
    rerender(<TrendCard label="Active trials" value="900" direction="down" deltaPercent={-6.8} />)
    expect(card?.getAttribute("data-direction")).toBe("down")
    expect(screen.getByText("-6.8%").className).toContain("text-rx-rose")
  })

  it("renders the living example in its rising scenario", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Active trials")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
  })

  it("trendCardVariants exposes the documented variants", () => {
    expect(trendCardVariants({ variant: "accent" })).toContain("border-brand/40")
    expect(trendCardVariants({ density: "compact" })).toContain("p-3")
  })
})
