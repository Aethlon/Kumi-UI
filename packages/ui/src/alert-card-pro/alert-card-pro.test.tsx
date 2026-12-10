import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AlertCardPro } from "./alert-card-pro"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("AlertCardPro", () => {
  it("renders level, source meta and message", () => {
    const { container } = render(
      <AlertCardPro
        title="Checkout latency above threshold"
        message="p95 latency is 840 ms for the last 10 minutes."
        level="warning"
        source="checkout-api"
        firedAt="08:42"
      />,
    )
    expect(container.querySelector('[data-slot="alert-card-pro"]')).toBeTruthy()
    expect(screen.getByText("Checkout latency above threshold")).toBeTruthy()
    expect(screen.getByText("p95 latency is 840 ms for the last 10 minutes.")).toBeTruthy()
    expect(screen.getByText("checkout-api")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("Warning")).toBeTruthy()
  })

  it("acknowledges once, then disables the action", () => {
    const onAcknowledge = vi.fn()
    const { container } = render(
      <AlertCardPro
        title="Disk above 90%"
        level="critical"
        source="worker-3"
        acknowledgedBy="you"
        acknowledgedAt="08:44"
        onAcknowledge={onAcknowledge}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: /Acknowledge/ }))
    expect(onAcknowledge).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="alert-card-pro"]')?.getAttribute("data-acknowledged")).toBe("true")
    expect(screen.getByText("ACKED BY YOU · 08:44")).toBeTruthy()

    const button = screen.getByRole("button", { name: /Acknowledged/ }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    // The state swap enters with a staged pop, and the check pops in with it.
    expect(button.className).toContain("s02-pop-in")
    expect(button.querySelector(".s02-check-pop")).toBeTruthy()
    fireEvent.click(button)
    expect(onAcknowledge).toHaveBeenCalledTimes(1)
  })

  it("respects a controlled acknowledged prop", () => {
    render(<AlertCardPro title="Queue draining" level="info" acknowledged acknowledgedAt="09:01" />)
    expect(screen.getByText("ACKED · 09:01")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /^Acknowledge$/ })).toBeNull()
  })

  it("does not acknowledge when disabled", () => {
    const onAcknowledge = vi.fn()
    render(<AlertCardPro title="Disk above 90%" disabled onAcknowledge={onAcknowledge} />)
    const button = screen.getByRole("button", { name: /Acknowledge/ }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    fireEvent.click(button)
    expect(onAcknowledge).not.toHaveBeenCalled()
  })
})
