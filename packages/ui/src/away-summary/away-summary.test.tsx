import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AwaySummary } from "./away-summary"

const ITEMS = [
  { id: "a1", category: "needs" as const, title: "Approve canary rollback", actionLabel: "Review" },
  { id: "a2", category: "failed" as const, title: "Trace upload timed out", actionLabel: "Retry" },
  { id: "a3", category: "done" as const, title: "Merged PR #412" },
]

describe("away-summary", () => {
  it("renders the telemetry counts and every update", () => {
    const { container } = render(<AwaySummary items={ITEMS} durationAway="1h 42m" />)
    expect(container.querySelector('[data-slot="away-summary"]')).toBeTruthy()
    expect(screen.getByText("Gone for 1h 42m")).toBeTruthy()
    expect(screen.getByText("Merged PR #412")).toBeTruthy()
    expect(screen.getAllByText("2 Attention").length).toBeGreaterThan(0)
  })

  it("filters updates and keeps the list in an entrance state", () => {
    const { container } = render(<AwaySummary items={ITEMS} />)
    fireEvent.click(screen.getByRole("tab", { name: "failed" }))
    expect(screen.getByText("Trace upload timed out")).toBeTruthy()
    expect(screen.queryByText("Merged PR #412")).toBeNull()
    expect(screen.getByRole("tab", { name: "failed" }).getAttribute("aria-selected")).toBe("true")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("handles an item with a visible state change", () => {
    const onAction = vi.fn()
    const { container } = render(<AwaySummary items={ITEMS} onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }))

    expect(onAction).toHaveBeenCalledWith("a2")
    expect(container.querySelector('[data-handled="true"]')).toBeTruthy()
    const handled = screen.getByRole("button", { name: /Handled/ })
    expect(handled.querySelector(".s02-check-pop")).toBeTruthy()
    expect((handled as HTMLButtonElement).disabled).toBe(true)
  })

  it("shows an animated empty bucket", () => {
    render(<AwaySummary items={[{ id: "a1", category: "needs", title: "One thing" }]} />)
    fireEvent.click(screen.getByRole("tab", { name: "done" }))
    expect(screen.getByText("Nothing in this bucket.").className).toContain("s02-pop-in")
  })
})
