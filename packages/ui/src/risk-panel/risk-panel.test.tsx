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

  it("filters by severity in the interactive example", () => {
    render(<RiskPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "High and critical" }))
    expect(screen.getByText("Data pipeline outage")).toBeTruthy()
    expect(screen.queryByText("Minor UI regression")).toBeNull()
  })
})
