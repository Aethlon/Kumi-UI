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

  it("level badge tint carries the printed level word and the action keeps a 44px target", () => {
    render(<RiskCard title="Tint check" level="critical" onAcknowledge={() => {}} />)
    const badge = screen.getByText("Critical")
    expect(badge.className).toContain("text-rx-rose")
    expect(badge.className).toContain("bg-rx-rose/15")
    expect(screen.getByRole("button", { name: "Acknowledge risk" }).className).toContain("min-h-11")
  })

  it("acknowledged state is announced as a status", () => {
    render(<RiskCard title="Done risk" level="low" acknowledged onAcknowledge={() => {}} />)
    expect(screen.getByRole("status").textContent).toContain("Acknowledged")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<RiskCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("High")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
