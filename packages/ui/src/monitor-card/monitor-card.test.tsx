import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MonitorCard } from "./monitor-card"
import { MonitorCardExample } from "./examples/monitor-card"

describe("MonitorCard", () => {
  it("renders name, status and readouts", () => {
    render(<MonitorCard name="API health check" status="up" uptime={99.98} latencyMs={42} lastChecked="08:42" />)
    expect(screen.getByText("API health check")).toBeTruthy()
    expect(screen.getByText("UP")).toBeTruthy()
    expect(screen.getByText("99.98%")).toBeTruthy()
    expect(screen.getByText("42 MS")).toBeTruthy()
  })

  it("exposes a data-slot with status", () => {
    const { container } = render(<MonitorCard status="down" />)
    expect(container.querySelector('[data-slot="monitor-card"]')?.getAttribute("data-status")).toBe("down")
    expect(screen.getByText("DOWN")).toBeTruthy()
  })

  it("moves status tone with the status prop", () => {
    const { container, rerender } = render(<MonitorCard status="up" />)
    const card = container.querySelector('[data-slot="monitor-card"]')
    expect(card?.getAttribute("data-status")).toBe("up")
    rerender(<MonitorCard status="degraded" />)
    expect(card?.getAttribute("data-status")).toBe("degraded")
    expect(screen.getByText("DEGRADED")).toBeTruthy()
  })

  it("fires onCheckNow from the button", () => {
    let clicks = 0
    render(<MonitorCard onCheckNow={() => { clicks += 1 }} />)
    fireEvent.click(screen.getByRole("button", { name: /Check now/ }))
    expect(clicks).toBe(1)
  })

  it("counts manual checks from the interactive example", () => {
    render(<MonitorCardExample />)
    expect(screen.getAllByText("UP").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Check now" }))
    expect(screen.getByText(/MANUAL CHECKS 1/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<MonitorCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
