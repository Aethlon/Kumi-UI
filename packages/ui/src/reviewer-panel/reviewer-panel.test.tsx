import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReviewerPanel } from "./reviewer-panel"
import { ReviewerPanelExample } from "./examples/reviewer-panel"

describe("ReviewerPanel", () => {
  it("renders verdicts and exposes a data-slot", () => {
    const { container } = render(
      <ReviewerPanel
        reviews={[
          { id: "r1", title: "Patch rounding", author: "Builder", verdict: "approve" },
          { id: "r2", title: "Drop legacy path", author: "Scout", verdict: "pending" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="reviewer-panel"]')).toBeTruthy()
    // "Approved" appears both as the telemetry label and the verdict pill.
    expect(screen.getAllByText("Approved").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("Pending")).toBeTruthy()
  })

  it("shows an empty state when there are no reviews", () => {
    render(<ReviewerPanel reviews={[]} />)
    expect(screen.getByText("No reviews pending.")).toBeTruthy()
  })

  it("advances a verdict from the interactive example", () => {
    render(<ReviewerPanelExample />)
    expect(screen.getAllByText("Commented")).toHaveLength(1)
    fireEvent.click(screen.getByRole("button", { name: "Advance review Drop legacy invoice path" }))
    expect(screen.getAllByText("Commented")).toHaveLength(2)
  })
})
