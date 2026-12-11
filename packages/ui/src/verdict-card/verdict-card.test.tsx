import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { VerdictCard } from "./verdict-card"
import { VerdictCardExample } from "./examples/verdict-card"

const base = {
  title: "Retention export approved",
  summary: "The Q3 customer export may proceed under the seven-year schedule.",
  outcome: "approved" as const,
  decidedBy: { name: "Priya Nair", role: "Approver" },
  decidedAt: "2026-09-14 · 09:15 UTC",
  reasons: ["Consent coverage verified for all 4,182 rows", "Legal hold check returned no conflicts"],
  confidence: 92,
}

describe("VerdictCard", () => {
  it("renders outcome hero, decider and reasons", () => {
    render(<VerdictCard {...base} />)
    expect(screen.getByText("Retention export approved")).toBeTruthy()
    expect(screen.getByText("APPROVED")).toBeTruthy()
    expect(screen.getByText("92% CONFIDENT")).toBeTruthy()
    expect(screen.getByText(/Consent coverage verified/)).toBeTruthy()
    expect(screen.getByText(/2026-09-14 · 09:15 UTC/)).toBeTruthy()
  })

  it("collapses and reopens reasons with an animated disclosure state", () => {
    const { container } = render(<VerdictCard {...base} />)
    const disclosure = container.querySelector("[data-reasons-open]")
    expect(disclosure?.getAttribute("data-reasons-open")).toBe("true")
    expect(disclosure?.getAttribute("aria-hidden")).toBe("false")

    const toggle = screen.getByRole("button", { name: "HIDE REASONS" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.className).toContain("min-h-11")
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "SHOW 2 REASONS" }).getAttribute("aria-expanded")).toBe("false")
    expect(disclosure?.getAttribute("data-reasons-open")).toBe("false")
    expect(disclosure?.getAttribute("aria-hidden")).toBe("true")
    expect(disclosure?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(screen.getByRole("button", { name: "SHOW 2 REASONS" }))
    expect(disclosure?.getAttribute("data-reasons-open")).toBe("true")
    expect(screen.getByText(/Legal hold check/)).toBeTruthy()
  })

  it("can start with reasons closed", () => {
    const { container } = render(<VerdictCard {...base} defaultReasonsOpen={false} />)
    const disclosure = container.querySelector("[data-reasons-open]")
    expect(disclosure?.getAttribute("data-reasons-open")).toBe("false")
    expect(screen.getByRole("button", { name: "SHOW 2 REASONS" })).toBeTruthy()
  })

  it("renders the living example on the approved outcome with reasons open", () => {
    const { container } = render(<VerdictCardExample />)
    expect(screen.getByText("APPROVED")).toBeTruthy()
    expect(container.querySelector("[data-reasons-open]")?.getAttribute("data-reasons-open")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "HIDE REASONS" }))
    expect(container.querySelector("[data-reasons-open]")?.getAttribute("data-reasons-open")).toBe("false")
  })

  it("labels rejected and escalated outcomes", () => {
    const { rerender } = render(<VerdictCard {...base} outcome="rejected" />)
    expect(screen.getByText("REJECTED")).toBeTruthy()
    rerender(<VerdictCard {...base} outcome="escalated" />)
    expect(screen.getByText("ESCALATED")).toBeTruthy()
  })
})
