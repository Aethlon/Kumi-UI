import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReviewCard } from "./review-card"
import { ReviewCardExample } from "./examples/review-card"

describe("ReviewCard", () => {
  it("renders reviewer, verdict pill, summary, and comment count", () => {
    render(
      <ReviewCard
        reviewerName="Priya Nair"
        verdict="changes-requested"
        commentsCount={7}
        timeLabel="3h ago"
        summary="Retry path needs a timeout guard."
      />,
    )
    expect(screen.getByText("Priya Nair")).toBeTruthy()
    expect(screen.getByText("Changes requested")).toBeTruthy()
    expect(screen.getByText(/Retry path needs a timeout guard/)).toBeTruthy()
    expect(screen.getByText("7")).toBeTruthy()
    expect(screen.getByText("comments")).toBeTruthy()
  })

  it("exposes a data-slot with the raw verdict", () => {
    const { container } = render(<ReviewCard reviewerName="Sam Ortiz" verdict="approved" commentsCount={1} />)
    const root = container.querySelector('[data-slot="review-card"]')
    expect(root?.getAttribute("data-verdict")).toBe("approved")
    expect(screen.getByText("comment")).toBeTruthy()
  })

  it("example verdict buttons are 44px targets with press feedback", () => {
    render(<ReviewCardExample />)
    const approve = screen.getByRole("button", { name: "Approve" })
    expect(approve.className).toContain("min-h-11")
    expect(approve.className).toContain("active:scale-[0.98]")
    expect(approve.className).toContain("focus-visible:bg-accent")
  })

  it("switches verdict pill from the interactive example", () => {
    render(<ReviewCardExample />)
    expect(screen.getByText("Changes requested")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(screen.getAllByText("Approved").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: "Approve" }).getAttribute("aria-pressed")).toBe("true")
  })
})
