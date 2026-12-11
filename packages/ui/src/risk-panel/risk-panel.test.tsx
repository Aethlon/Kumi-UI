import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RiskPanel } from "./risk-panel"
import { RiskPanelExample } from "./examples/risk-panel"

const RISKS = [
  { title: "Data pipeline outage", level: "critical" as const, likelihood: 6, impact: 9 },
  { title: "Minor UI regression", level: "low" as const, likelihood: 3, impact: 2 },
]

describe("RiskPanel", () => {
  it("renders level counts and ranked risks with scores", () => {
    render(<RiskPanel risks={RISKS} />)
    expect(screen.getByText("Data pipeline outage")).toBeTruthy()
    expect(screen.getByText("6x9=54")).toBeTruthy()
    expect(screen.getAllByText("Critical").length).toBeGreaterThan(0)
    expect(screen.getByText("2 risks")).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<RiskPanel risks={[]} />)
    expect(container.querySelector('[data-slot="risk-panel"]')).toBeTruthy()
    expect(screen.getByText("No risks recorded.")).toBeTruthy()
  })

  it("living example shows all risks first, then hands over on pointer interaction", () => {
    const { container } = render(<RiskPanelExample />)
    expect(screen.getByText("Data pipeline outage")).toBeTruthy()
    expect(screen.getByText("Minor UI regression")).toBeTruthy()
    expect(screen.getByText(/Showing: All risks/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("level counts render with their printed labels and ranked rows stagger in", () => {
    const { container } = render(<RiskPanel risks={RISKS} />)
    const criticalCount = container.querySelector('[data-slot="risk-count"][data-level="critical"]')
    expect(criticalCount?.textContent).toContain("1")
    expect(criticalCount?.textContent).toContain("Critical")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })
})
