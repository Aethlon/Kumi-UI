import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RecommendationList } from "./recommendation-list"
import { recommendationListVariants } from "./recommendation-list.variants"
import type { RecommendationItem } from "./recommendation-list.types"
import Example from "./examples/recommendation-list"

const ITEMS: RecommendationItem[] = [
  {
    id: "a",
    title: "Cache the usage query",
    rationale: "Cuts p95 latency on the dashboard.",
    impact: "high",
    confidence: 92,
    effort: "2h",
    category: "Performance",
  },
  { id: "b", title: "Archive stale reports", impact: "low" },
]

describe("RecommendationList", () => {
  it("renders ranked items with impact badges and confidence", () => {
    const { container } = render(<RecommendationList items={ITEMS} />)
    expect(container.querySelector('[data-slot="recommendation-list"]')).toBeTruthy()
    expect(screen.getByText("Cache the usage query")).toBeTruthy()
    expect(screen.getByText(/high impact/)).toBeTruthy()
    expect(screen.getByText("92%")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="recommendation-list-item"]')).toHaveLength(2)
  })

  it("selects via checkbox and applies, firing callbacks", () => {
    const onSelectionChange = vi.fn()
    const onApply = vi.fn()
    render(
      <RecommendationList
        items={ITEMS}
        onSelectionChange={onSelectionChange}
        onApply={onApply}
      />,
    )
    fireEvent.click(
      screen.getByRole("checkbox", { name: /Select recommendation: Cache/ }),
    )
    expect(onSelectionChange).toHaveBeenCalledWith(["a"])
    expect(screen.getByText(/1 selected/)).toBeTruthy()

    fireEvent.click(screen.getAllByRole("button", { name: "Apply" })[0])
    expect(onApply).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByRole("button", { name: /Applied/ })).toBeTruthy()
  })

  it("renders the empty state", () => {
    render(<RecommendationList items={[]} emptyLabel="Nothing ranked." />)
    expect(screen.getByText("Nothing ranked.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(recommendationListVariants({})).toContain("rounded-2xl")
    expect(recommendationListVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(recommendationListVariants({ density: "compact" })).toContain("p-3")
  })
})

describe("RecommendationListExample", () => {
  it("applies a recommendation and updates the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: "Apply" })[1])
    expect(screen.getByText(/Applied: 1/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/0 selected/)).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("controlled selection from the example reflects in the count", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("checkbox", { name: /Select recommendation: Cache/ }))
    expect(screen.getByText(/1 selected/)).toBeTruthy()
  })
})
