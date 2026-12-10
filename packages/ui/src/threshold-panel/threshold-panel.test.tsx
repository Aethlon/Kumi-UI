import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThresholdPanel } from "./threshold-panel"
import { ThresholdPanelExample } from "./examples/threshold-panel"

const ITEMS = [
  { id: "lat", label: "p95 latency", value: 842, threshold: 800, unit: "ms" },
  { id: "cpu", label: "CPU util", value: 61, threshold: 85, unit: "%" },
]

describe("ThresholdPanel", () => {
  it("renders a meter per threshold and counts breaches", () => {
    render(<ThresholdPanel items={ITEMS} />)
    expect(screen.getAllByRole("meter")).toHaveLength(2)
    expect(screen.getByText("BREACHED")).toBeTruthy()
    expect(screen.getByText(/1 BREACHING/)).toBeTruthy()
  })

  it("exposes a data-slot", () => {
    const { container } = render(<ThresholdPanel items={ITEMS} />)
    expect(container.querySelector('[data-slot="threshold-panel"]')).toBeTruthy()
  })

  it("filters to breaching rows only", () => {
    render(<ThresholdPanel items={ITEMS} />)
    fireEvent.click(screen.getByRole("button", { name: "Breaching" }))
    expect(screen.queryByText("CPU util")).toBeNull()
    expect(screen.getByText("p95 latency")).toBeTruthy()
  })

  it("filters from the interactive example", () => {
    render(<ThresholdPanelExample />)
    fireEvent.click(screen.getAllByRole("button", { name: "OK" })[0] as HTMLElement)
    expect(screen.queryByText("p95 latency")).toBeNull()
  })
})
