import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HealthPanel } from "./health-panel"
import type { ServiceHealth } from "./health-panel.types"

const SERVICES: ServiceHealth[] = [
  { id: "api", name: "API", status: "healthy", latencyMs: 42, uptime: "99.98%" },
  { id: "db", name: "Database", status: "degraded", latencyMs: 187 },
  { id: "queue", name: "Queue", status: "down" },
  { id: "search", name: "Search", status: "maintenance", latencyMs: 12 },
]

afterEach(() => {
  cleanup()
})

describe("HealthPanel", () => {
  it("renders the services grid with status badges and meta", () => {
    const { container } = render(<HealthPanel services={SERVICES} />)
    expect(container.querySelector('[data-slot="health-panel"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-service]").length).toBe(4)
    expect(screen.getByText("API")).toBeTruthy()
    expect(screen.getByText("Database")).toBeTruthy()
    expect(screen.getByText("1/4 HEALTHY")).toBeTruthy()
    expect(screen.getByText("3 NEEDS ATTENTION")).toBeTruthy()
    expect(screen.getByText("42 ms")).toBeTruthy()
    expect(screen.getByText("99.98%")).toBeTruthy()
    expect(screen.getAllByText("Healthy").length).toBeGreaterThan(0)
    expect(screen.getByText("Degraded")).toBeTruthy()
    expect(screen.getByText("Down")).toBeTruthy()
    expect(screen.getByText("Maintenance")).toBeTruthy()
  })

  it("shows ALL HEALTHY when every service is healthy", () => {
    render(<HealthPanel services={[{ id: "api", name: "API", status: "healthy" }]} />)
    expect(screen.getByText("ALL HEALTHY")).toBeTruthy()
    expect(screen.getByText("1/1 HEALTHY")).toBeTruthy()
  })

  it("shows an empty state without services", () => {
    render(<HealthPanel services={[]} />)
    expect(screen.getByText("No services reported yet.")).toBeTruthy()
    expect(screen.getByText("0 SERVICES")).toBeTruthy()
  })

  it("stages tile entrances and keeps motion reduced-safe", () => {
    const { container } = render(<HealthPanel services={SERVICES} />)
    const list = container.querySelector("ul")
    expect(list?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-service="api"]')?.className).toContain("transition-")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })

  it("replays the summary pop when the healthy count changes", () => {
    const { container, rerender } = render(<HealthPanel services={SERVICES} />)
    const before = container.querySelector('[data-slot="health-summary"]')?.textContent
    rerender(<HealthPanel services={SERVICES.map((service) => ({ ...service, status: "healthy" as const }))} />)
    const after = container.querySelector('[data-slot="health-summary"]')?.textContent
    expect(before).toBe("1/4 HEALTHY")
    expect(after).toBe("4/4 HEALTHY")
    expect(container.querySelector('[data-slot="health-summary"]')?.className).toContain("s02-pop-in")
  })
})
