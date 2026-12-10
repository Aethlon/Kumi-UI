import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { VerdictCard } from "./verdict-card"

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

  it("collapses and reopens reasons", () => {
    render(<VerdictCard {...base} />)
    fireEvent.click(screen.getByRole("button", { name: "HIDE REASONS" }))
    expect(screen.queryByText(/Legal hold check/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "SHOW 2 REASONS" }))
    expect(screen.getByText(/Legal hold check/)).toBeTruthy()
  })

  it("can start with reasons closed", () => {
    render(<VerdictCard {...base} defaultReasonsOpen={false} />)
    expect(screen.queryByText(/Legal hold check/)).toBeNull()
  })

  it("labels rejected and escalated outcomes", () => {
    const { rerender } = render(<VerdictCard {...base} outcome="rejected" />)
    expect(screen.getByText("REJECTED")).toBeTruthy()
    rerender(<VerdictCard {...base} outcome="escalated" />)
    expect(screen.getByText("ESCALATED")).toBeTruthy()
  })
})
