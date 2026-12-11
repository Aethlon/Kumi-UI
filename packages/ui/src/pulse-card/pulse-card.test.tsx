import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PulseCard } from "./pulse-card"

afterEach(cleanup)

describe("PulseCard", () => {
  it("renders value, unit and the printed status for live", () => {
    const { container } = render(
      <PulseCard label="Edge gateway" value={1284} unit="req/s" status="live" caption="Heartbeats every 5 s" />,
    )
    expect(container.querySelector('[data-slot="pulse-card"]')).toBeTruthy()
    expect(screen.getByText("1,284")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("Heartbeats every 5 s")).toBeTruthy()
    expect(container.querySelector('[data-slot="pulse-card"]')?.getAttribute("data-pulsing")).toBe("true")
  })

  it("does not breathe when pulsing is controlled off", () => {
    const { container } = render(<PulseCard label="Gateway" value={42} status="live" pulsing={false} />)
    expect(container.querySelector('[data-slot="pulse-card"]')?.hasAttribute("data-pulsing")).toBe(false)
  })

  it("never breathes for a down status and hides the toggle on request", () => {
    const { container } = render(<PulseCard label="Gateway" value={0} status="down" hideToggle />)
    expect(screen.getByText("Down")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
    expect(container.querySelector('[data-slot="pulse-card"]')?.hasAttribute("data-pulsing")).toBe(false)
  })

  it("toggles the pulse through the button", () => {
    const onPulsingChange = vi.fn()
    const { container } = render(
      <PulseCard label="Gateway" value={42} status="warn" onPulsingChange={onPulsingChange} />,
    )
    expect(screen.getByText("Needs attention")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Stop pulse" }))
    expect(onPulsingChange).toHaveBeenCalledWith(false)
    expect(container.querySelector('[data-slot="pulse-card"]')?.hasAttribute("data-pulsing")).toBe(false)
  })
})

describe("PulseCard example", () => {
  it("starts live and hands over permanently when the pulse toggle is used", async () => {
    const { default: Example } = await import("./examples/pulse-card")
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/STATUS LIVE/)).toBeTruthy()
    const toggle = screen.getByRole("button", { name: "Stop pulse" })
    expect(toggle.className).toContain("size-11")
    fireEvent.click(toggle)
    expect(screen.getByText(/STATUS LIVE/)).toBeTruthy()
    expect(screen.getByText(/PULSE OFF/)).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
