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
    const { container } = render(<ThreatCardExample />)
    const button = screen.getByRole("button", { name: "Acknowledge threat" })
    expect(button.className).toContain("min-h-11")
    const card = container.querySelectorAll('[data-slot="threat-card"]')[0]
    expect(card?.getAttribute("data-acknowledged")).toBe("false")
    fireEvent.click(button)
    expect(screen.getByText("Acknowledged")).toBeTruthy()
    expect(card?.getAttribute("data-acknowledged")).toBe("true")
    expect(screen.getByRole("status").className).toContain("motion-reduce:animate-none")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<ThreatCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
