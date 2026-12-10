import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TestResultsCard } from "./test-results-card"
import Example from "./examples/test-results-card"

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

  it("restages the list and rolls the summary when the filter changes", () => {
    const { container } = render(<TestResultsCard tests={TESTS} />)
    const root = container.querySelector('[data-slot="test-results-card"]')
    expect(root?.getAttribute("data-filter")).toBe("all")
    const summary = container.querySelector('[aria-live="polite"] span')
    expect(summary?.textContent).toBe("1p · 1f · 1s")
    expect(summary?.className).toContain("motion-reduce:animate-none")

    fireEvent.click(screen.getByRole("button", { name: "Skipped" }))
    expect(root?.getAttribute("data-filter")).toBe("skip")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(screen.queryByText("copies patch text")).toBeNull()
  })

  it("names each state icon and keeps 44px filter targets", () => {
    const { container } = render(<TestResultsCard tests={TESTS} />)
    expect(screen.getByRole("img", { name: "Passed" })).toBeTruthy()
    expect(screen.getByRole("img", { name: "Failed" })).toBeTruthy()
    expect(screen.getByRole("img", { name: "Skipped" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "All" }).className).toContain("min-h-11")
    expect(container.querySelector("ul")?.className).toContain("overscroll-contain")
  })

  it("renders a living example that parks under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("diff-viewer-pro suite")).toBeTruthy()
    expect(screen.getAllByRole("img").length).toBeGreaterThan(0)
  })
})
