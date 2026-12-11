import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ComplianceCard } from "./compliance-card"
import { ComplianceCardExample } from "./examples/compliance-card"

describe("ComplianceCard", () => {
  it("renders control, framework, status meter and evidence meta", () => {
    render(
      <ComplianceCard
        title="Access control"
        framework="SOC 2 CC6.1"
        status="partial"
        progress={68}
        evidenceCount={24}
        nextReview="2026-09-30"
      />,
    )
    expect(screen.getByText("Access control")).toBeTruthy()
    expect(screen.getByText("SOC 2 CC6.1")).toBeTruthy()
    expect(screen.getByText("Partial")).toBeTruthy()
    expect(screen.getByText("Evidence 24")).toBeTruthy()
    expect(screen.getByText("Review 2026-09-30")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("68")
  })

  it("exposes a data-status attribute", () => {
    const { container } = render(<ComplianceCard title="Control" status="non-compliant" progress={10} />)
    expect(container.querySelector('[data-slot="compliance-card"]')?.getAttribute("data-status")).toBe(
      "non-compliant",
    )
    expect(screen.getByText("Non-compliant")).toBeTruthy()
  })

  it("tweens its status and meter when props change", () => {
    const { container, rerender } = render(
      <ComplianceCard title="Access control" status="partial" progress={68} />,
    )
    expect(screen.getByText("68%")).toBeTruthy()
    rerender(<ComplianceCard title="Access control" status="compliant" progress={100} />)
    const root = container.querySelector('[data-slot="compliance-card"]')
    expect(root?.getAttribute("data-status")).toBe("compliant")
    expect(screen.getByText("Compliant")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("100")
  })

  it("shows the reviewed state when acknowledged upfront", () => {
    const { container } = render(
      <ComplianceCard title="Control" status="compliant" progress={100} acknowledged onAcknowledge={() => undefined} />,
    )
    expect(container.querySelector('[data-slot="compliance-card"]')?.getAttribute("data-acknowledged")).toBe("true")
    expect(screen.getByText("Reviewed")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Mark reviewed" })).toBeNull()
  })

  it("marks reviewed from the interactive example", () => {
    render(<ComplianceCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Mark reviewed" }))
    expect(screen.getByText("Reviewed")).toBeTruthy()
  })
})
