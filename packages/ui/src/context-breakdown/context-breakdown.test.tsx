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

  it("grows the stacked bar on mount with a bounded stagger", () => {
    const { container } = render(<ContextBreakdown segments={SEGMENTS} maxTokens={8000} />)
    const fills = Array.from(container.querySelectorAll('[data-slot="context-segment-fill"]')) as HTMLElement[]
    expect(fills[0]?.dataset.ready).toBe("true")
    expect(fills[0]?.style.width).toBe("25%")
    expect(fills[1]?.style.width).toBe("75%")
    expect(fills[0]?.style.transitionDelay).toBe("0ms")
    expect(fills[1]?.style.transitionDelay).toBe("40ms")
    expect(fills[0]?.className).toContain("motion-reduce:transition-none")
  })

  it("keeps the segment hit area 44px tall on touch and stamps the selection", () => {
    const { container } = render(<ContextBreakdown segments={SEGMENTS} maxTokens={8000} />)
    const group = container.querySelector('[role="group"][aria-label="Context segments"]') as HTMLElement
    expect(group.parentElement?.className).toContain("h-11")
    expect(group.querySelector("button")?.className).toContain("h-full")

    const legend = screen.getAllByRole("button", { name: /History/ })[1]!
    expect(legend.className).toContain("min-h-11")
    expect(legend.className).toContain("active:scale-[0.99]")
    fireEvent.click(legend)
    expect(legend.getAttribute("aria-pressed")).toBe("true")
    expect(legend.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("re-reveals the detail line and collapses it before unmount", () => {
    const { container } = render(<ContextBreakdown segments={SEGMENTS} />)
    const detail = () => container.querySelector('[data-slot="context-detail"]') as HTMLElement
    fireEvent.click(screen.getAllByRole("button", { name: /System prompt/ })[1]!)
    expect(detail().dataset.state).toBe("open")
    expect(detail().querySelector("p")?.textContent).toBe("Pinned instructions.")
    fireEvent.click(screen.getAllByRole("button", { name: /History/ })[1]!)
    expect(detail().dataset.state).toBe("closed")
    expect(detail().className).toContain("[grid-template-rows:0fr]")
    expect(detail().className).toContain("motion-reduce:transition-none")
    expect(detail().getAttribute("aria-hidden")).toBe("true")
  })
})
