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

  it("autoplays horizons in the example and hands over on interaction", () => {
    const { container } = render(<ForecastPanelExample />)
    expect(screen.getByText("Mon")).toBeTruthy()
    expect(screen.getByText("HORIZON 7 DAYS")).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("Mon")).toBeTruthy()
  })
})
