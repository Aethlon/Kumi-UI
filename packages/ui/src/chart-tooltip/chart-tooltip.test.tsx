import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartTooltip } from "./chart-tooltip"
import { chartTooltipVariants } from "./chart-tooltip.variants"
import Example from "./examples/chart-tooltip"

const ENTRIES = [
  { label: "Runs", value: "1,284", color: "var(--chart-1)" },
  { label: "Errors", value: 42 },
]

describe("ChartTooltip", () => {
  it("renders label, entry rows and total", () => {
    render(<ChartTooltip label="Mon 09" entries={ENTRIES} total="1,326" />)
    expect(screen.getByRole("tooltip")).toBeTruthy()
    expect(screen.getByText("MON 09")).toBeTruthy()
    expect(screen.getByText("Runs")).toBeTruthy()
    expect(screen.getByText("1,284")).toBeTruthy()
    expect(screen.getByText("42")).toBeTruthy()
    expect(screen.getByText("Total")).toBeTruthy()
    expect(screen.getByText("1,326")).toBeTruthy()
  })

  it("renders the empty label without entries", () => {
    render(<ChartTooltip />)
    expect(screen.getByText("No data")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chartTooltipVariants({ variant: "quiet" })).toContain("border-dashed")
  })

  it("example point selector updates the tooltip", () => {
    render(<Example />)
    expect(screen.getByText(/POINT \/ TUE 09/)).toBeTruthy()
    expect(screen.getByText("1,512")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Wed 09" }))
    expect(screen.getByText(/POINT \/ WED 09/)).toBeTruthy()
    expect(screen.getByText("998")).toBeTruthy()
  })

  it("stages in as an open floating surface with staggered entries", () => {
    const { container } = render(<ChartTooltip label="Mon 09" entries={ENTRIES} total="1,326" />)
    const tooltip = screen.getByRole("tooltip")
    expect(tooltip).toHaveAttribute("data-open")
    expect(tooltip.className).toContain("data-open:s02-tooltip-in")
    expect(tooltip.className).toContain("data-closed:s02-tooltip-out")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("living example hands over permanently on selection", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.click(screen.getByRole("button", { name: "Mon 09" }))
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
  })
})
