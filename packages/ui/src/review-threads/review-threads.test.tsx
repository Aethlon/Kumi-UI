import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReviewThreads } from "./review-threads"
import { ReviewThreadsExample } from "./examples/review-threads"

const THREADS = [
  {
    id: "t1",
    authorName: "Priya Nair",
    file: "src/cart.ts",
    line: 142,
    body: "This retry has no timeout.",
    resolved: false,
    repliesCount: 3,
  },
]

describe("ReviewThreads", () => {
  it("renders threads with anchors and tallies", () => {
    render(<ReviewThreads threads={THREADS} />)
    expect(screen.getByText("This retry has no timeout.")).toBeTruthy()
    expect(screen.getByText(/src\/cart\.ts/)).toBeTruthy()
    expect(screen.getByText(":142")).toBeTruthy()
    expect(screen.getByText("1 OPEN · 0 RESOLVED")).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ReviewThreads threads={[]} />)
    expect(container.querySelector('[data-slot="review-threads"]')).toBeTruthy()
    expect(screen.getByText(/No review threads yet/)).toBeTruthy()
  })

  it("resolve toggle is a 44px press target with a resolved state", () => {
    const { container } = render(<ReviewThreads threads={THREADS} />)
    const button = screen.getByRole("button", { name: "Resolve thread by Priya Nair" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("focus-visible:bg-accent")
    fireEvent.click(button)
    expect(container.querySelector('[data-resolved="true"]')).toBeTruthy()
    expect(screen.getByText("Resolved")).toBeTruthy()
  })

  it("toggles resolve state from the interactive example", () => {
    render(<ReviewThreadsExample />)
    const button = screen.getByRole("button", { name: "Resolve thread by Priya Nair" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(button)
    expect(screen.getByRole("button", { name: "Reopen thread by Priya Nair" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByText("Resolved").length).toBeGreaterThan(0)
  })
})
