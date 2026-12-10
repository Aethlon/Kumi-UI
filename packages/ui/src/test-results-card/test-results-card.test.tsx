import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TestResultsCard } from "./test-results-card"

const TESTS = [
  { id: "t1", name: "renders gutter numbers", state: "pass" as const, duration: "812ms" },
  { id: "t2", name: "copies patch text", state: "fail" as const, error: "clipboard unavailable" },
  { id: "t3", name: "visual baselines", state: "skip" as const },
]

describe("TestResultsCard", () => {
  it("renders per-test rows with counts", () => {
    const { container } = render(<TestResultsCard tests={TESTS} />)
    expect(screen.getByText("renders gutter numbers")).toBeTruthy()
    expect(screen.getByText("copies patch text")).toBeTruthy()
    expect(screen.getByText("clipboard unavailable")).toBeTruthy()
    expect(screen.getByText("1p · 1f · 1s")).toBeTruthy()
    expect(container.querySelector('[data-slot="test-results-card"]')).toBeTruthy()
  })

  it("filters rows when a filter chip is clicked", () => {
    render(<TestResultsCard tests={TESTS} />)
    fireEvent.click(screen.getByRole("button", { name: "Failed" }))
    expect(screen.getByText("copies patch text")).toBeTruthy()
    expect(screen.queryByText("renders gutter numbers")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "All" }))
    expect(screen.getByText("renders gutter numbers")).toBeTruthy()
  })
})
