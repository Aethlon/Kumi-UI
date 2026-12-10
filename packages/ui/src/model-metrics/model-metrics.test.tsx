import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelMetrics } from "./model-metrics"
import { ModelMetricsExample } from "./examples/model-metrics"

const entries = [
  { id: "flash", label: "Flash", quality: 78, latencyMs: 420, costPer1M: 0.38 },
  { id: "frontier", label: "Frontier", quality: 96, latencyMs: 2400, costPer1M: 10 },
]

describe("ModelMetrics", () => {
  it("renders metric tiles and marks top quality", () => {
    render(<ModelMetrics entries={entries} />)
    expect(screen.getByText("TOP QUALITY")).toBeTruthy()
    expect(screen.getAllByRole("meter")).toHaveLength(2)
    expect(screen.getByText("420MS")).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<ModelMetrics entries={[]} />)
    expect(screen.getByText("No model metrics yet.")).toBeTruthy()
  })

  it("reorders entries from the interactive example", () => {
    const { container } = render(<ModelMetricsExample />)
    const before = container.querySelectorAll("li")[0]?.textContent
    fireEvent.click(screen.getByRole("button", { name: "Cheapest" }))
    const after = container.querySelectorAll("li")[0]?.textContent
    expect(after).not.toBe(before)
    expect(after).toContain("Flash")
  })

  it("animates quality changes and progress fills without gating data", () => {
    const { container } = render(<ModelMetrics entries={entries} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const meter = screen.getAllByRole("meter")[0]
    expect(meter?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(meter?.className).toContain("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none")
    const roll = container.querySelector(".s02-pop-in")
    expect(roll?.textContent).toBe("78")
    expect(screen.getByText("TOP QUALITY").closest(".s02-check-pop")).toBeTruthy()
  })
})
