import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChartLegend } from "./chart-legend"
import { chartLegendVariants } from "./chart-legend.variants"
import Example from "./examples/chart-legend"

const ITEMS = [
  { id: "runs", label: "Runs", value: "12.4k" },
  { id: "errors", label: "Errors", value: "312", visible: false },
  { id: "retries", label: "Retries", disabled: true },
]

describe("ChartLegend", () => {
  it("renders series with values and initial visibility from item.visible", () => {
    render(<ChartLegend items={ITEMS} />)
    expect(screen.getByRole("button", { name: "Hide Runs series" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "Show Errors series" })).toHaveAttribute("aria-pressed", "false")
    expect(screen.getByText("12.4k")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /Retries/ })).toBeNull()
  })

  it("toggles uncontrolled visibility and reports callbacks", () => {
    const onToggle = vi.fn()
    const onVisibilityChange = vi.fn()
    render(<ChartLegend items={ITEMS} onToggle={onToggle} onVisibilityChange={onVisibilityChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Hide Runs series" }))
    expect(screen.getByRole("button", { name: "Show Runs series" })).toBeTruthy()
    expect(onToggle).toHaveBeenCalledWith("runs", expect.objectContaining({ id: "runs" }), false)
    expect(onVisibilityChange).toHaveBeenCalledWith(expect.arrayContaining(["runs", "errors"]))
  })

  it("supports controlled hiddenIds without internal drift", () => {
    const { rerender } = render(<ChartLegend items={ITEMS} hiddenIds={[]} />)
    expect(screen.getByRole("button", { name: "Hide Runs series" })).toBeTruthy()
    rerender(<ChartLegend items={ITEMS} hiddenIds={["runs"]} />)
    expect(screen.getByRole("button", { name: "Show Runs series" })).toBeTruthy()
  })

  it("hide all / show all utility flips every series", () => {
    render(<ChartLegend items={ITEMS.slice(0, 2)} />)
    fireEvent.click(screen.getByRole("button", { name: "Hide all" }))
    expect(screen.getByRole("button", { name: "Show all" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show all" }))
    expect(screen.getByRole("button", { name: "Hide Runs series" })).toBeTruthy()
  })

  it("exposes orientation variants", () => {
    expect(chartLegendVariants({ orientation: "vertical" })).toContain("flex-col")
  })

  it("example drives the chart and readout", () => {
    render(<Example />)
    expect(screen.getByText(/VISIBLE \/ RUNS, ERRORS, RETRIES/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hide Errors series" }))
    expect(screen.getByText(/VISIBLE \/ RUNS, RETRIES/)).toBeTruthy()
  })

  it("marks item visibility state and gives chips a 44px press target", () => {
    render(<ChartLegend items={ITEMS} />)
    const runs = screen.getByRole("button", { name: "Hide Runs series" })
    expect(runs).toHaveAttribute("data-visible", "true")
    expect(runs.className).toContain("min-h-11")
    expect(runs.className).toContain("active:scale-[0.98]")
    fireEvent.click(runs)
    expect(screen.getByRole("button", { name: "Show Runs series" })).not.toHaveAttribute("data-visible")
  })

  it("living example hands over permanently on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hide Errors series" }))
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
  })
})
