import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SlaMeter } from "./sla-meter"
import { SlaMeterExample } from "./examples/sla-meter"

describe("SlaMeter", () => {
  it("renders its label and exposes meter values", () => {
    render(<SlaMeter label="SLA attainment" value={99.95} target={99.9} windowLabel="LAST 30 DAYS" />)
    expect(screen.getByText("SLA attainment")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("99.95")
    expect(meter.getAttribute("aria-valuemax")).toBe("100")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("SLA attainment")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<SlaMeter label="SLA attainment" value={99.95} target={99.9} windowLabel="LAST 30 DAYS" />)
    expect(container.querySelector('[data-slot="sla-meter"]')).toBeTruthy()
  })

  it("reads below SLA in rose when the target is missed", () => {
    const { container } = render(<SlaMeter label="SLA attainment" value={99.5} target={99.9} />)
    expect(container.querySelector('[data-slot="sla-meter"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Below SLA")).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<SlaMeterExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
