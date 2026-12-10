import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RiskCard } from "./risk-card"
import { RiskCardExample } from "./examples/risk-card"

describe("RiskCard", () => {
  it("renders title, level, exposure and mitigation", () => {
    render(
      <RiskCard
        title="Single-region dependency"
        level="high"
        mitigation="Add a second active region."
        likelihood={7}
        impact={9}
      />,
    )
    expect(screen.getByText("Single-region dependency")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(screen.getByText("Add a second active region.")).toBeTruthy()
    expect(screen.getByText(/Exposure 63/)).toBeTruthy()
  })

  it("exposes a data-level attribute", () => {
    const { container } = render(<RiskCard title="Risk" level="critical" />)
    expect(container.querySelector('[data-slot="risk-card"]')?.getAttribute("data-level")).toBe("critical")
  })

  it("acknowledges from the interactive example", () => {
    render(<RiskCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge risk" }))
    expect(screen.getByText("Acknowledged")).toBeTruthy()
  })
})
