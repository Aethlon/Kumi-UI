import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CompliancePanel } from "./compliance-panel"

const controls = [
  { id: "c1", label: "MFA enforced for admins", framework: "SOC 2 · CC6.1", status: "pass" as const, detail: "Verified 12 days ago" },
  { id: "c2", label: "Session timeout ≤ 15 min", framework: "SOC 2 · CC6.6", status: "fail" as const, detail: "Currently 60 min" },
  { id: "c3", label: "Quarterly access review", framework: "ISO 27001 · A.9.2", status: "warning" as const },
  { id: "c4", label: "Vendor risk reassessment", framework: "GDPR · Art. 28", status: "pending" as const },
]

describe("CompliancePanel", () => {
  it("renders controls with a pass summary", () => {
    render(<CompliancePanel controls={controls} />)
    expect(screen.getByText("MFA enforced for admins")).toBeTruthy()
    expect(screen.getByText("1/4 PASS")).toBeTruthy()
    expect(screen.getByRole("progressbar")).toBeTruthy()
  })

  it("filters controls by status", () => {
    render(<CompliancePanel controls={controls} />)
    fireEvent.click(screen.getByRole("button", { name: "FAIL" }))
    expect(screen.getByText("Session timeout ≤ 15 min")).toBeTruthy()
    expect(screen.queryByText("MFA enforced for admins")).toBeNull()
  })

  it("shows an empty state when a filter matches nothing", () => {
    render(
      <CompliancePanel
        controls={[{ id: "c1", label: "Only control", status: "pass" }]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "FAIL" }))
    expect(screen.getByText("No fail controls.")).toBeTruthy()
  })

  it("reports selection through onControlSelect", () => {
    const onControlSelect = vi.fn()
    render(<CompliancePanel controls={controls} onControlSelect={onControlSelect} />)
    fireEvent.click(screen.getByText("MFA enforced for admins"))
    expect(onControlSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "c1" }))
  })

  it("marks the active filter with aria-pressed", () => {
    render(<CompliancePanel controls={controls} />)
    const all = screen.getByRole("button", { name: "ALL" })
    const fail = screen.getByRole("button", { name: "FAIL" })
    expect(all.getAttribute("aria-pressed")).toBe("true")
    expect(fail.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(fail)
    expect(fail.getAttribute("aria-pressed")).toBe("true")
    expect(all.getAttribute("aria-pressed")).toBe("false")
  })

  it("updates the score readout when a control is remediated", () => {
    const { rerender } = render(<CompliancePanel controls={controls} />)
    expect(screen.getByText(/1\/4 PASS/)).toBeTruthy()
    const remediated = controls.map((control) =>
      control.id === "c2" ? { ...control, status: "pass" as const } : control,
    )
    rerender(<CompliancePanel controls={remediated} />)
    expect(screen.getByText(/2\/4 PASS/)).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50")
  })

  it("exposes data-slot", () => {
    const { container } = render(<CompliancePanel controls={controls} />)
    expect(container.querySelector('[data-slot="compliance-panel"]')).toBeTruthy()
  })
})
