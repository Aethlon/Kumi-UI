import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import "@testing-library/jest-dom/vitest"

import { InsightChart } from "./insight-chart"
import Example from "./examples/insight-chart"

const DATA = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 58 },
  { label: "Thu", value: 84, insight: "Spike after rebuild.", highlight: true },
]

describe("InsightChart", () => {
  it("renders bars, peak meta and the highlighted insight by default", () => {
    const { container } = render(<InsightChart data={DATA} unit="mentions" />)
    expect(container.textContent).toContain("PEAK 84 MENTIONS")
    expect(screen.getByText("Spike after rebuild.")).toBeTruthy()
    expect(screen.getByText(/1 INSIGHT MARKER/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /peak Thu at 84mentions/ })).toBeTruthy()
  })

  it("reads the hovered bar in the live readout", () => {
    const { container } = render(<InsightChart data={DATA} />)
    fireEvent.mouseEnter(screen.getByRole("button", { name: /Mon: 42/ }))
    const readout = container.querySelector('[aria-live="polite"]')
    expect(readout?.textContent).toContain("Mon")
    expect(readout?.textContent).not.toContain("Spike after rebuild.")
  })

  it("shows the empty label with no data", () => {
    render(<InsightChart data={[]} />)
    expect(screen.getByText("No data to plot yet.")).toBeTruthy()
  })

  it("example renders with insight readout", () => {
    render(<Example />)
    expect(screen.getByText(/Spike after the registry rebuild post/)).toBeTruthy()
  })
})
