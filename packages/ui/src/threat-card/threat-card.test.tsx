import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThreatCard } from "./threat-card"
import { ThreatCardExample } from "./examples/threat-card"

describe("ThreatCard", () => {
  it("renders actor, type, severity and confidence meta", () => {
    render(
      <ThreatCard
        title="Credential stuffing campaign"
        actor="APT-KESTREL"
        threatType="Account takeover"
        severity="high"
        confidence={86}
        indicatorCount={142}
      />,
    )
    expect(screen.getByText("Credential stuffing campaign")).toBeTruthy()
    expect(screen.getByText("APT-KESTREL")).toBeTruthy()
    expect(screen.getByText("Account takeover")).toBeTruthy()
    expect(screen.getByText("86%")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
  })

  it("exposes a data-severity attribute", () => {
    const { container } = render(<ThreatCard title="Threat" severity="critical" />)
    expect(container.querySelector('[data-slot="threat-card"]')?.getAttribute("data-severity")).toBe("critical")
  })

  it("acknowledges from the interactive example", () => {
    render(<ThreatCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge threat" }))
    expect(screen.getByText("Acknowledged")).toBeTruthy()
  })
})
