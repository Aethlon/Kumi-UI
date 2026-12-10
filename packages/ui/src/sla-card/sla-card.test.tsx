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

  it("drops below the contract from the interactive example", () => {
    render(<SlaCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Decrease value" }))
    expect(screen.getByText("Below SLA")).toBeTruthy()
  })
})
