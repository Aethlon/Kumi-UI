import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CodeReviewBar } from "./code-review-bar"
import { CodeReviewBarExample } from "./examples/code-review-bar"

describe("CodeReviewBar", () => {
  it("renders the three actions and a no-verdict state", () => {
    render(<CodeReviewBar />)
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Request changes" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Comment" })).toBeTruthy()
    expect(screen.getByText("NO VERDICT YET")).toBeTruthy()
  })

  it("exposes a data-slot and disables actions when disabled", () => {
    const { container } = render(<CodeReviewBar disabled />)
    expect(container.querySelector('[data-slot="code-review-bar"]')).toBeTruthy()
    expect((screen.getByRole("button", { name: "Approve" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("sets the verdict and fires callbacks from the interactive example", () => {
    render(<CodeReviewBarExample />)
    fireEvent.click(screen.getAllByRole("button", { name: "Approve" })[0] as HTMLElement)
    expect(screen.getByText("Approved")).toBeTruthy()
    expect((screen.getAllByRole("button", { name: "Approve" })[0] as HTMLElement).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/APPROVE SUBMITTED/)).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: "Request changes" })[0] as HTMLElement)
    expect(screen.getByText("Changes requested")).toBeTruthy()
    expect((screen.getAllByRole("button", { name: "Request changes" })[0] as HTMLElement).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByRole("button", { name: "Approve" })[0]?.className).toContain("min-h-11")
  })
})
