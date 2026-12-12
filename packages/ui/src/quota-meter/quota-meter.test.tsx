import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { QuotaMeter } from "./quota-meter"
import type { QuotaMeterProps } from "./quota-meter.types"

const BASE: QuotaMeterProps = { used: 1240, limit: 2000, unit: "tokens" }

describe("QuotaMeter", () => {
  it("renders the default label and formatted readouts", () => {
    render(<QuotaMeter {...BASE} />)
    expect(screen.getByText("Quota")).toBeTruthy()
    expect(screen.getByText("62% · 760 tokens left")).toBeTruthy()
    expect(screen.getByText("1,240 / 2,000 tokens")).toBeTruthy()
    expect(screen.getByText("760 tokens remaining")).toBeTruthy()
  })

  it("exposes meter semantics with a human-readable valuetext", () => {
    render(<QuotaMeter {...BASE} />)
    const meter = screen.getByRole("meter", { name: "Quota" })
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-valuemax")).toBe("2000")
    expect(meter.getAttribute("aria-valuenow")).toBe("1240")
    expect(meter.getAttribute("aria-valuetext")).toBe("62% used, 1,240 of 2,000 tokens")
  })

  it("uses the custom label for the header and meter name", () => {
    render(<QuotaMeter {...BASE} label="Monthly API quota" />)
    expect(screen.getByText("Monthly API quota")).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Monthly API quota" })).toBeTruthy()
  })

  it("fills segments proportionally to used/limit", () => {
    const { container } = render(<QuotaMeter used={1000} limit={2000} segments={48} />)
    expect(container.querySelectorAll("[data-filled]").length).toBe(24)
  })

  it("fills a custom segment count proportionally", () => {
    const { container } = render(<QuotaMeter used={1} limit={4} segments={10} />)
    expect(container.querySelectorAll("[data-filled]").length).toBe(3)
  })

  it("tones filled segments brand violet while healthy", () => {
    const { container } = render(<QuotaMeter used={1000} limit={2000} />)
    const filled = container.querySelector("[data-filled]")
    expect(filled?.className).toContain("bg-brand")
    expect(filled?.className).toContain("shadow-[0_0_5px_var(--brand)]")
  })

  it("tones filled segments amber in the approaching band", () => {
    const { container } = render(<QuotaMeter used={1600} limit={2000} />)
    const filled = container.querySelector("[data-filled]")
    expect(filled?.className).toContain("bg-rx-amber")
  })

  it("tones filled segments rose above 90% used", () => {
    const { container } = render(<QuotaMeter used={1900} limit={2000} />)
    const filled = container.querySelector("[data-filled]")
    expect(filled?.className).toContain("bg-rx-rose")
  })

  it("renders a subtle threshold tick at 90%", () => {
    const { container } = render(<QuotaMeter {...BASE} />)
    const tick = container.querySelector('[data-threshold="90"]')
    expect(tick).toBeTruthy()
    expect(tick?.getAttribute("style")).toContain("left: 90%")
  })

  it("clamps the meter value and fill when used exceeds limit", () => {
    render(<QuotaMeter used={2500} limit={2000} unit="tokens" segments={48} />)
    const meter = screen.getByRole("meter", { name: "Quota" })
    expect(meter.getAttribute("aria-valuenow")).toBe("2000")
    expect(meter.getAttribute("aria-valuetext")).toBe("125% used, 2,500 of 2,000 tokens")
    expect(screen.getByText("2,500 / 2,000 tokens")).toBeTruthy()
    expect(screen.getByText("0 tokens remaining")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<QuotaMeter {...BASE} />)
    expect(container.querySelector('[data-slot="quota-meter"]')).toBeTruthy()
  })
})
