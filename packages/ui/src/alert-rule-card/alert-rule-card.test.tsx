import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AlertRuleCard } from "./alert-rule-card"
import { AlertRuleCardExample } from "./examples/alert-rule-card"

describe("AlertRuleCard", () => {
  it("renders the condition summary and severity", () => {
    render(<AlertRuleCard title="High p95 latency" threshold={800} unit="ms" duration="5m" severity="page" />)
    expect(screen.getByText("High p95 latency")).toBeTruthy()
    expect(screen.getByText("800 ms")).toBeTruthy()
    expect(screen.getByText("for 5m")).toBeTruthy()
    expect(screen.getByText("PAGE")).toBeTruthy()
    expect(screen.getByText("ENABLED")).toBeTruthy()
  })

  it("exposes a data-slot with enabled state", () => {
    const { container } = render(<AlertRuleCard />)
    const root = container.querySelector('[data-slot="alert-rule-card"]')
    expect(root?.getAttribute("data-enabled")).toBe("true")
    expect(root?.getAttribute("data-severity")).toBe("page")
  })

  it("pauses the rule from the switch", () => {
    render(<AlertRuleCard title="High p95 latency" />)
    const control = screen.getByRole("switch", { name: "Enable rule: High p95 latency" })
    expect(control.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("PAUSED")).toBeTruthy()
    expect(screen.getByText(/will not fire/)).toBeTruthy()
  })

  it("toggles the controlled leg in the example", () => {
    render(<AlertRuleCardExample />)
    const control = screen.getByRole("switch", { name: "Enable rule: High p95 latency" })
    fireEvent.click(control)
    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(screen.getAllByText("PAUSED").length).toBeGreaterThanOrEqual(1)
  })
})
