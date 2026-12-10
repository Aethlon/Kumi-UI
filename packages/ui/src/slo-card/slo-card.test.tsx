import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SloCard } from "./slo-card"
import { SloCardExample } from "./examples/slo-card"

describe("SloCard", () => {
  it("renders objective vs measured SLI on a meter", () => {
    render(<SloCard name="Checkout success rate" target={99.95} actual={99.97} errorBudgetRemaining={38} />)
    const meter = screen.getByRole("meter", { name: /Checkout success rate SLO attainment/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("99.97")
    expect(screen.getByText("On track")).toBeTruthy()
    expect(screen.getByText("SLO · INTERNAL")).toBeTruthy()
    expect(screen.getByText(/ERROR BUDGET 38% LEFT/)).toBeTruthy()
  })

  it("exposes a data-slot and reads missed in rose", () => {
    const { container } = render(<SloCard actual={99.6} target={99.95} />)
    expect(container.querySelector('[data-slot="slo-card"]')?.getAttribute("data-tone")).toBe("missed")
    expect(screen.getByText("Missed")).toBeTruthy()
  })

  it("slips to at-risk from the interactive example", () => {
    render(<SloCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Decrease value" }))
    expect(screen.getByText("At risk")).toBeTruthy()
  })
})
