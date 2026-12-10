import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { KpiDelta } from "./kpi-delta"

describe("KpiDelta", () => {
  it("renders a KPI card with value, pill and caption", () => {
    const { container } = render(
      <KpiDelta
        label="Monthly revenue"
        value="$1.24M"
        delta={8.6}
        caption="vs last quarter"
      />,
    )
    expect(screen.getByText("Monthly revenue")).toBeTruthy()
    expect(screen.getByText("$1.24M")).toBeTruthy()
    expect(screen.getByText("+8.6%")).toBeTruthy()
    expect(screen.getByText("vs last quarter")).toBeTruthy()
    expect(container.querySelector('[data-slot="kpi-delta"]')).toBeTruthy()
  })

  it("colors a decline rose unless polarity is inverted", () => {
    const bad = render(<KpiDelta label="Churn" value="2.1%" delta={-1.4} />)
    expect(bad.container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("negative")
    const good = render(
      <KpiDelta label="Churn" value="1.8%" delta={-1.4} invertPolarity />,
    )
    expect(good.container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("positive")
  })

  it("renders a mini trend with the last bar emphasised", () => {
    const { container } = render(
      <KpiDelta label="Runs" value="14,820" delta={12.4} trend={[4, 7, 5, 9, 12]} />,
    )
    expect(container.querySelectorAll("[data-trend-bar]").length).toBe(5)
    const last = container.querySelector('[data-trend-bar="4"]') as HTMLElement
    expect(last.style.opacity).toBe("1")
  })

  it("renders without a pill when no delta is given", () => {
    const { container } = render(<KpiDelta label="Uptime" value="99.98%" />)
    expect(container.querySelector("[data-tone]")).toBeNull()
  })
})
