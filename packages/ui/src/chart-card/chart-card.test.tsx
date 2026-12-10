import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartCard } from "./chart-card"
import { chartCardVariants } from "./chart-card.variants"
import Example from "./examples/chart-card"

describe("ChartCard", () => {
  it("renders title, meta, actions, body and footer slots", () => {
    render(
      <ChartCard title="Weekly runs" description="Runs per day" meta="LAST 7D" actions={<span>Actions</span>} footer={<span>Footer note</span>}>
        <div>Chart body</div>
      </ChartCard>,
    )
    expect(screen.getByText("Weekly runs")).toBeTruthy()
    expect(screen.getByText("Runs per day")).toBeTruthy()
    expect(screen.getByText("LAST 7D")).toBeTruthy()
    expect(screen.getByText("Actions")).toBeTruthy()
    expect(screen.getByText("Chart body")).toBeTruthy()
    expect(screen.getByText("Footer note")).toBeTruthy()
  })

  it("renders the empty state without children", () => {
    render(<ChartCard title="Empty" />)
    expect(screen.getByText("No chart data")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chartCardVariants({ variant: "outline" })).toContain("bg-transparent")
    expect(chartCardVariants({ size: "lg" })).toContain("p-5")
  })

  it("example range toggle updates data and readout", () => {
    render(<Example />)
    expect(screen.getByText(/RANGE \/ 7D/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "30D" }))
    expect(screen.getByText(/RANGE \/ 30D · POINTS 10/)).toBeTruthy()
  })
})
