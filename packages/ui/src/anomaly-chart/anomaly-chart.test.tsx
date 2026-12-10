import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import "@testing-library/jest-dom/vitest"

import { AnomalyChart } from "./anomaly-chart"
import Example from "./examples/anomaly-chart"

const DATA = [
  { label: "12:00", value: 118 },
  { label: "12:20", value: 486, anomaly: true, note: "Spike during rebuild." },
  { label: "12:40", value: 121 },
]

describe("AnomalyChart", () => {
  it("counts anomalies and pre-selects the first anomaly note", () => {
    render(<AnomalyChart data={DATA} unit="ms" />)
    expect(screen.getByText(/1 ANOMALY/)).toBeTruthy()
    expect(screen.getByText("Spike during rebuild.")).toBeTruthy()
    expect(screen.getByText(/Anomaly 1/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /first at 12:20/ })).toBeTruthy()
  })

  it("reads NORMAL when a normal point is focused", () => {
    render(<AnomalyChart data={DATA} />)
    fireEvent.focus(screen.getByRole("button", { name: /12:00: 118, normal/ }))
    expect(screen.getByText("Normal")).toBeTruthy()
  })

  it("states no anomalies when none are flagged", () => {
    render(
      <AnomalyChart
        data={[
          { label: "A", value: 1 },
          { label: "B", value: 2 },
        ]}
      />,
    )
    expect(screen.getByText("No anomalies flagged in this window.")).toBeTruthy()
    expect(screen.getByText(/0 ANOMALIES/)).toBeTruthy()
  })

  it("example renders both anomaly notes on focus", () => {
    render(<Example />)
    fireEvent.focus(screen.getByRole("button", { name: /12:35: 402ms, anomaly/ }))
    expect(screen.getByText(/cache cold after restart/)).toBeTruthy()
  })
})
