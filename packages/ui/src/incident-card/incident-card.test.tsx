import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { IncidentCard } from "./incident-card"

afterEach(() => {
  cleanup()
})

describe("IncidentCard", () => {
  it("renders severity, status, started time and summary", () => {
    const { container } = render(
      <IncidentCard
        title="Elevated 5xx on checkout API"
        severity="sev2"
        status="investigating"
        startedAt="08:42"
        duration="24m"
        summary="Error budget burning at 3× the alert threshold."
      />,
    )
    expect(container.querySelector('[data-slot="incident-card"]')).toBeTruthy()
    expect(screen.getByText("Elevated 5xx on checkout API")).toBeTruthy()
    expect(screen.getByText("SEV-2")).toBeTruthy()
    expect(screen.getByText("Investigating")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("24m")).toBeTruthy()
    expect(screen.getByText(/Error budget burning/)).toBeTruthy()
  })

  it("renders responders with initials and a count", () => {
    render(
      <IncidentCard
        title="Elevated 5xx on checkout API"
        severity="sev1"
        status="identified"
        responders={[
          { id: "ana", name: "Ana Ruiz", initials: "AR", role: "Incident lead" },
          { id: "sam", name: "Sam Okafor", initials: "SO" },
        ]}
      />,
    )
    expect(screen.getByText("SEV-1")).toBeTruthy()
    expect(screen.getByText("Identified")).toBeTruthy()
    expect(screen.getByText("Ana Ruiz, Sam Okafor")).toBeTruthy()
    expect(screen.getByText("2 RESPONDERS · INCIDENT LEAD")).toBeTruthy()
    expect(screen.getByLabelText("Ana Ruiz")).toBeTruthy()
  })

  it("renders without responders or meta", () => {
    render(<IncidentCard title="Deploy freeze lifted" severity="sev4" status="resolved" />)
    expect(screen.getByText("SEV-4")).toBeTruthy()
    expect(screen.getByText("Resolved")).toBeTruthy()
    expect(screen.queryByText(/RESPONDER/)).toBeNull()
  })

  it("breathes the siren only for an unresolved SEV-1", () => {
    const { container, rerender } = render(
      <IncidentCard title="Payment outage" severity="sev1" status="investigating" />,
    )
    expect(container.querySelector("svg")?.getAttribute("class")).toContain("s02-breathe")

    rerender(<IncidentCard title="Payment outage" severity="sev1" status="resolved" />)
    expect(container.querySelector("svg")?.getAttribute("class") ?? "").not.toContain("s02-breathe")
  })

  it("keeps status and meta changes animated and reduced-motion safe", () => {
    const { container, rerender } = render(
      <IncidentCard title="5xx" severity="sev2" status="investigating" startedAt="08:42" duration="24m" summary="Burning." />,
    )
    expect(container.innerHTML).toContain("s02-pop-in")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
    rerender(
      <IncidentCard title="5xx" severity="sev2" status="monitoring" startedAt="08:42" duration="31m" summary="Burning." />,
    )
    expect(screen.getByText("Monitoring")).toBeTruthy()
    expect(screen.getByText("31m")).toBeTruthy()
  })
})
