import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ContextBreakdown } from "./context-breakdown"
import { contextBreakdownVariants } from "./context-breakdown.variants"
import Example from "./examples/context-breakdown"

const SEGMENTS = [
  { id: "system", label: "System prompt", tokens: 1000, tone: "brand" as const, detail: "Pinned instructions." },
  { id: "history", label: "History", tokens: 3000, tone: "sky" as const },
]

describe("ContextBreakdown", () => {
  it("prints token counts and percentages for every segment", () => {
    render(<ContextBreakdown segments={SEGMENTS} maxTokens={8000} />)
    expect(screen.getByText(/4,000 \/ 8,000 TOKENS · 50%/)).toBeTruthy()
    expect(screen.getByText("System prompt")).toBeTruthy()
    expect(screen.getByText(/1,000 · 25%/)).toBeTruthy()
    expect(screen.getByText(/3,000 · 75%/)).toBeTruthy()
  })

  it("selecting a legend row fires onSegmentSelect and shows its detail", () => {
    const onSegmentSelect = vi.fn()
    render(<ContextBreakdown segments={SEGMENTS} onSegmentSelect={onSegmentSelect} />)
    fireEvent.click(screen.getAllByRole("button", { name: /System prompt/ })[1]!)
    expect(onSegmentSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "system" }))
    expect(screen.getByText("Pinned instructions.")).toBeTruthy()
  })

  it("quiet variant drops the panel chrome but keeps the hairline in default", () => {
    expect(contextBreakdownVariants({ variant: "default" })).toContain("border-border/35")
    expect(contextBreakdownVariants({ variant: "quiet" })).not.toContain("bg-card")
  })

  it("example dataset switch swaps the segments", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Research run" }))
    expect(screen.getByText("Source excerpts")).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: /Source excerpts/ })[1]!)
    expect(screen.getByText(/SELECTED SEGMENT \/ SOURCES/)).toBeTruthy()
  })
})
