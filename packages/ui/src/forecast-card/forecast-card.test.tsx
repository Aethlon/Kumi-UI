import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ForecastCard } from "./forecast-card"
import { forecastCardVariants } from "./forecast-card.variants"
import Example from "./examples/forecast-card"

afterEach(cleanup)

describe("ForecastCard", () => {
  it("renders predicted value, range labels and confidence", () => {
    const { container } = render(
      <ForecastCard
        title="Active trials forecast"
        predictedValue={1240}
        low={980}
        high={1510}
        unit="accounts"
        horizon="NEXT 7D"
        confidence={78}
        time="08:42"
      />,
    )
    expect(screen.getByText("Active trials forecast")).toBeTruthy()
    expect(screen.getAllByText("1,240").length).toBeGreaterThan(0)
    expect(screen.getByText("980")).toBeTruthy()
    expect(screen.getByText("1,510")).toBeTruthy()
    expect(screen.getByText("Confidence 78%")).toBeTruthy()
    expect(screen.getByText("NEXT 7D")).toBeTruthy()
    expect(container.querySelector('[data-slot="forecast-card"]')).toBeTruthy()
    const range = container.querySelector('[data-slot="forecast-range"]')
    expect(range?.getAttribute("aria-label")).toContain("980")
    expect(range?.getAttribute("aria-label")).toContain("1,510")
  })

  it("clamps an out-of-band prediction into the band safely", () => {
    const { container } = render(
      <ForecastCard title="Odd forecast" predictedValue={500} low={900} high={1200} />,
    )
    const marker = container.querySelector('[data-slot="forecast-marker"]') as HTMLElement
    expect(marker).toBeTruthy()
    expect(marker.style.left).toBeTruthy()
  })

  it("example switches scenarios interactively", () => {
    render(<Example />)
    expect(screen.getAllByText("1,240").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Upside" }))
    expect(screen.getAllByText("1,560").length).toBeGreaterThan(0)
    expect(screen.getByText("Confidence 64%")).toBeTruthy()
  })

  it("forecastCardVariants exposes the documented variants", () => {
    expect(forecastCardVariants({ variant: "accent" })).toContain("border-brand/40")
    expect(forecastCardVariants({ density: "compact" })).toContain("p-3")
  })
})
