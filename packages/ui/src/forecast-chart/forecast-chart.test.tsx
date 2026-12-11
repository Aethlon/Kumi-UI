import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import "@testing-library/jest-dom/vitest"

import { ForecastChart } from "./forecast-chart"
import Example from "./examples/forecast-chart"

const ACTUAL = [
  { label: "Wed", value: 51 },
  { label: "Thu", value: 84 },
]
const FORECAST = [
  { label: "Fri", value: 76, lower: 61, upper: 92 },
  { label: "Sat", value: 44, lower: 31, upper: 59 },
]

describe("ForecastChart", () => {
  it("counts actual and forecast points and states the next forecast", () => {
    render(<ForecastChart actual={ACTUAL} forecast={FORECAST} unit="mentions" />)
    expect(screen.getByText(/2 ACTUAL · 2 FORECAST/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /next forecast Fri at 76mentions/ })).toBeTruthy()
    expect(screen.getByText("FORECAST")).toBeTruthy()
  })

  it("reads the forecast range when a forecast point is focused", () => {
    render(<ForecastChart actual={ACTUAL} forecast={FORECAST} />)
    fireEvent.focus(screen.getByRole("button", { name: /Fri: forecast 76, range 61 to 92/ }))
    expect(screen.getAllByText("Forecast").length).toBeGreaterThan(0)
    expect(screen.getByText(/61–92/)).toBeTruthy()
  })

  it("reads ACTUAL for an observed point", () => {
    render(<ForecastChart actual={ACTUAL} forecast={FORECAST} />)
    fireEvent.focus(screen.getByRole("button", { name: /Thu: 84, actual/ }))
    expect(screen.getAllByText("Actual").length).toBeGreaterThan(0)
  })

  it("shows the empty label when both series are empty", () => {
    render(<ForecastChart actual={[]} forecast={[]} />)
    expect(screen.getByText("No data to plot yet.")).toBeTruthy()
  })

  it("example renders the band legend and animates in once", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Band")).toBeTruthy()
    expect(container.querySelector("svg.s02-list-in")).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
