import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RecommendationCard } from "./recommendation-card"

const base = {
  title: "Add hold checks to purge runbooks",
  summary: "Every purge job should verify the legal-hold flag before deleting.",
  impact: "high" as const,
  effort: "low" as const,
  confidence: 78,
  horizon: "now" as const,
  expectedBenefit: "Removes the last manual step before the Q3 audit.",
  owner: "Platform",
}

describe("RecommendationCard", () => {
  it("renders impact/effort meters and derived priority", () => {
    render(<RecommendationCard {...base} />)
    expect(screen.getByText("Add hold checks to purge runbooks")).toBeTruthy()
    expect(screen.getByText("HIGH PRIORITY")).toBeTruthy()
    expect(screen.getByRole("img", { name: "Impact: high" })).toBeTruthy()
    expect(screen.getByRole("img", { name: "Effort: low" })).toBeTruthy()
    expect(screen.getByText("78%")).toBeTruthy()
  })

  it("accepts, reports and undoes", () => {
    const onAccept = vi.fn()
    render(<RecommendationCard {...base} onAccept={onAccept} />)
    fireEvent.click(screen.getByRole("button", { name: /Accept recommendation/ }))
    expect(onAccept).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Accepted/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(screen.getByRole("button", { name: /Accept recommendation/ })).toBeTruthy()
  })

  it("dismisses and reports", () => {
    const onDismiss = vi.fn()
    render(<RecommendationCard {...base} onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Dismissed/)).toBeTruthy()
  })

  it("derives a defer priority for high effort and low impact", () => {
    render(<RecommendationCard {...base} impact="low" effort="high" />)
    expect(screen.getByText("DEFER")).toBeTruthy()
  })
})
