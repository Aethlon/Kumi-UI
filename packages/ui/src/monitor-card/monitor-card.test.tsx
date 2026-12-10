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

  it("fires onCheckNow from the button", () => {
    let clicks = 0
    render(<MonitorCard onCheckNow={() => { clicks += 1 }} />)
    fireEvent.click(screen.getByRole("button", { name: /Check now/ }))
    expect(clicks).toBe(1)
  })

  it("goes down from the interactive example", () => {
    render(<MonitorCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Simulate outage" }))
    expect(screen.getByText("DOWN")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Check now" }))
    expect(screen.getByText(/MANUAL CHECKS 1/)).toBeTruthy()
  })
})
