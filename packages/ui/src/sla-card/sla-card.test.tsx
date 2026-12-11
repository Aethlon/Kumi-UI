import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SlaCard } from "./sla-card"
import { SlaCardExample } from "./examples/sla-card"

describe("SlaCard", () => {
  it("renders target vs actual on a meter", () => {
    render(<SlaCard service="API platform" target={99.9} actual={99.95} windowLabel="LAST 30 DAYS" />)
    const meter = screen.getByRole("meter", { name: /API platform SLA attainment/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("99.95")
    expect(screen.getByText("Meeting SLA")).toBeTruthy()
    expect(screen.getByText("SLA · CONTRACT")).toBeTruthy()
  })

  it("exposes a data-slot and reads below SLA in rose", () => {
    const { container } = render(<SlaCard actual={99.5} target={99.9} />)
    expect(container.querySelector('[data-slot="sla-card"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Below SLA")).toBeTruthy()
    expect(screen.getByText("SERVICE CREDITS AT RISK")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<SlaCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(container.querySelector('[data-slot="sla-card"]')?.getAttribute("data-tone")).toBe("brand")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("transitions tones as actual crosses the contract", () => {
    const { container, rerender } = render(<SlaCard actual={99.88} target={99.9} />)
    expect(container.querySelector('[data-slot="sla-card"]')?.getAttribute("data-tone")).toBe("amber")
    rerender(<SlaCard actual={99.72} target={99.9} />)
    expect(container.querySelector('[data-slot="sla-card"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("SERVICE CREDITS AT RISK")).toBeTruthy()
  })
})
