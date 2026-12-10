import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SparkDonut } from "./spark-donut"

const segments = [
  { label: "Passed", value: 80, tone: "emerald" as const },
  { label: "Failed", value: 20, tone: "rose" as const },
]

describe("SparkDonut", () => {
  it("renders one arc per segment with a total in the centre", () => {
    const { container } = render(<SparkDonut segments={segments} />)
    expect(container.querySelectorAll("[data-segment]").length).toBe(2)
    // Centre total (80 + 20)
    expect(screen.getByText("100")).toBeTruthy()
  })

  it("shows the focused segment in the centre readout", () => {
    const { container } = render(<SparkDonut segments={segments} />)
    const failed = container.querySelector('[data-segment="Failed"]')
    expect(failed).toBeTruthy()
    fireEvent.focus(failed as Element)
    expect(screen.getByText("Failed · 20%")).toBeTruthy()
  })

  it("renders legend buttons when showLegend is set", () => {
    render(<SparkDonut segments={segments} showLegend />)
    fireEvent.click(screen.getByRole("button", { name: /Passed/ }))
    expect(screen.getByText("Passed · 80%")).toBeTruthy()
  })

  it("renders an empty state with no segments", () => {
    render(<SparkDonut segments={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
