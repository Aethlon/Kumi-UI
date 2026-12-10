import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReviewerPanel } from "./reviewer-panel"
import { ReviewerPanelExample } from "./examples/reviewer-panel"

const REVIEWS = [
  { id: "r1", title: "Patch rounding", author: "Builder", verdict: "approve" as const },
  { id: "r2", title: "Drop legacy path", author: "Scout", verdict: "pending" as const },
]

describe("ReviewerPanel", () => {
  it("renders verdicts and exposes a data-slot", () => {
    const { container } = render(<ReviewerPanel reviews={REVIEWS} />)
    expect(container.querySelector('[data-slot="reviewer-panel"]')).toBeTruthy()
    // "Approved" appears both as the telemetry label and the verdict pill.
    expect(screen.getAllByText("Approved").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("Pending")).toBeTruthy()
  })

  it("shows an empty state when there are no reviews", () => {
    const { container } = render(<ReviewerPanel reviews={[]} />)
    expect(screen.getByText("No reviews pending.")).toBeTruthy()
    expect(container.querySelector("p.s02-reveal")).toBeTruthy()
  })

  it("fires the advance callback for a review row", () => {
    const onAdvanceReview = vi.fn()
    render(<ReviewerPanel reviews={REVIEWS} onAdvanceReview={onAdvanceReview} />)
    fireEvent.click(screen.getByRole("button", { name: "Advance review Drop legacy path" }))
    expect(onAdvanceReview).toHaveBeenCalledWith("r2")
  })

  it("staggers rows in and animates changed counters", () => {
    const { container } = render(<ReviewerPanel reviews={REVIEWS} onAdvanceReview={() => undefined} />)
    const rows = container.querySelectorAll("ul > li")
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.className).toContain("motion-reduce:animate-none")
    expect((rows[0] as HTMLElement).style.animationDelay).toBe("0ms")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")
    expect(rows[0]?.getAttribute("data-verdict")).toBe("approve")
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Advance review Drop legacy path" }).className).toContain("size-11")
  })

  it("advances a verdict from the interactive example", () => {
    render(<ReviewerPanelExample />)
    expect(screen.getAllByText("Commented")).toHaveLength(1)
    fireEvent.click(screen.getByRole("button", { name: "Advance review Drop legacy invoice path" }))
    expect(screen.getAllByText("Commented")).toHaveLength(2)
  })

  it("renders the final state under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<ReviewerPanel reviews={REVIEWS} />)
    expect(screen.getByText("Patch rounding")).toBeTruthy()
    expect(screen.getByText("1/2")).toBeTruthy()
  })
})
