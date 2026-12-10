import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ForecastPanel } from "./forecast-panel"
import { ForecastPanelExample } from "./examples/forecast-panel"

describe("ForecastPanel", () => {
  it("renders range bands, values and confidence", () => {
    render(
      <ForecastPanel
        title="Demand forecast"
        unit="k"
        points={[{ label: "Mon", value: 42, low: 36, high: 49, confidence: 88 }]}
      />,
    )
    expect(screen.getByText("Demand forecast")).toBeTruthy()
    expect(screen.getByText("Mon")).toBeTruthy()
    expect(screen.getByText("42k")).toBeTruthy()
    expect(screen.getByText("88%")).toBeTruthy()
    expect(screen.getByText("36k to 49k")).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ForecastPanel points={[]} />)
    expect(container.querySelector('[data-slot="forecast-panel"]')).toBeTruthy()
    expect(screen.getByText("No forecast intervals yet.")).toBeTruthy()
  })

  it("switches horizon in the interactive example", () => {
    render(<ForecastPanelExample />)
    expect(screen.getByText("Mon")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "30 days" }))
    expect(screen.getByText("Week 1")).toBeTruthy()
    expect(screen.queryByText("Mon")).toBeNull()
  })
})
