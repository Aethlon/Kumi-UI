import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PredictionCard } from "./prediction-card"
import { PredictionCardExample } from "./examples/prediction-card"

describe("PredictionCard", () => {
  it("renders value, confidence meter and model meta", () => {
    render(<PredictionCard label="Churn risk" value="18%" confidence={64} model="gbm-v4" horizon="next 30d" trend="up" />)
    expect(screen.getByText("Churn risk")).toBeTruthy()
    expect(screen.getByText("18%")).toBeTruthy()
    expect(screen.getByText("Rising")).toBeTruthy()
    expect(screen.getByText("gbm-v4")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("64")
    expect(meter.getAttribute("aria-label")).toBe("Churn risk confidence")
  })

  it("exposes a data-slot", () => {
    const { container } = render(<PredictionCard value="42" confidence={50} />)
    expect(container.querySelector('[data-slot="prediction-card"]')).toBeTruthy()
  })

  it("acknowledges from the interactive example", () => {
    render(<PredictionCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge prediction" }))
    expect(screen.getAllByText("Acknowledged").length).toBeGreaterThan(0)
  })

  it("sharpened scenario raises confidence in the example", () => {
    render(<PredictionCardExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Sharpened signals" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
