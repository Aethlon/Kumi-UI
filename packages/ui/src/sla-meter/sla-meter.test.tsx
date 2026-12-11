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
    const root = container.querySelector('[data-slot="sla-meter"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-meeting")).toBe("true")
    expect(root?.getAttribute("data-target")).toBe("99.9")
    const indicator = container.querySelector('[data-slot="progress-indicator"]')
    expect(indicator?.getAttribute("class")).toContain("bg-brand")
    expect(indicator?.getAttribute("class")).toContain("duration-300")
    expect(indicator?.getAttribute("class")).toContain("motion-reduce:transition-none")
    const dot = container.querySelector("[data-status-dot]")
    expect(dot?.getAttribute("class")).toContain("bg-brand")
  })

  it("reads below SLA in rose when the target is missed", () => {
    const { container } = render(<SlaMeter label="SLA attainment" value={99.5} target={99.9} />)
    const root = container.querySelector('[data-slot="sla-meter"]')
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(root?.getAttribute("data-meeting")).toBeNull()
    expect(screen.getByText("Below SLA")).toBeTruthy()
    const dot = container.querySelector("[data-status-dot]")
    expect(dot?.getAttribute("class")).toContain("bg-rx-rose")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<SlaMeterExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("99.95")
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("99.95")
  })
})
