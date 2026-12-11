import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TrendPanel } from "./trend-panel"
import { trendPanelChipVariants } from "./trend-panel.variants"
import Example from "./examples/trend-panel"

const TRENDS = [
  { id: "t1", label: "Active trials", value: "1,284", direction: "up" as const, deltaPercent: 12.4 },
  { id: "t2", label: "Churn", value: "2.1", direction: "down" as const, deltaPercent: -4.2 },
  { id: "t3", label: "Error rate", value: "0.42", direction: "up" as const, deltaPercent: 3.1 },
]

function rowOrder(container: HTMLElement) {
  const text = container.textContent ?? ""
  return ["Active trials", "Churn", "Error rate"]
    .map((label) => text.indexOf(label))
    .sort((a, b) => a - b)
}

afterEach(cleanup)

describe("TrendPanel", () => {
  it("renders a table sorted by largest rise by default", () => {
    const { container } = render(<TrendPanel trends={TRENDS} />)
    expect(screen.getByText("Active trials")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    expect(screen.getByText("-4.2%")).toBeTruthy()
    expect(container.querySelector('[data-slot="trend-panel"]')).toBeTruthy()
    const text = container.textContent ?? ""
    expect(text.indexOf("Active trials")).toBeLessThan(text.indexOf("Error rate"))
    expect(text.indexOf("Error rate")).toBeLessThan(text.indexOf("Churn"))
  })

  it("re-sorts with the sort chips", () => {
    const { container } = render(<TrendPanel trends={TRENDS} />)
    fireEvent.click(screen.getByRole("button", { name: "Largest fall" }))
    const text = container.textContent ?? ""
    expect(text.indexOf("Churn")).toBeLessThan(text.indexOf("Active trials"))
    fireEvent.click(screen.getByRole("button", { name: "A–Z" }))
    const text2 = container.textContent ?? ""
    expect(text2.indexOf("Active trials")).toBeLessThan(text2.indexOf("Churn"))
    expect(rowOrder(container)).toBeTruthy()
  })

  it("reports row selection", () => {
    const onSelect = vi.fn()
    render(<TrendPanel trends={TRENDS} selectedId="t2" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /churn/i })
    expect(row.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "t2" }))
  })

  it("renders the empty state", () => {
    render(<TrendPanel trends={[]} emptyLabel="Nothing moving." />)
    expect(screen.getByText("Nothing moving.")).toBeTruthy()
  })

  it("renders the living example and moves selection on row click", () => {
    render(<Example />)
    const churn = screen.getByRole("button", { name: /churn/i })
    fireEvent.click(churn)
    expect(churn.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/Selected: t4/)).toBeTruthy()
  })

  it("chip variants carry selected styling and a 44px touch target", () => {
    expect(trendPanelChipVariants({ selected: true })).toContain("bg-foreground")
    expect(trendPanelChipVariants({ selected: false })).toContain("hover:bg-accent")
    expect(trendPanelChipVariants()).toContain("min-h-11")
  })
})
