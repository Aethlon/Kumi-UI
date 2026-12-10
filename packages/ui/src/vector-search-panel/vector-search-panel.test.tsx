import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VectorSearchPanel } from "./vector-search-panel"

const RESULTS = [
  { id: "v1", title: "Q4 revenue reconciliation", source: "finance_docs", kind: "chunk", score: 0.97, snippet: "Net revenue after refunds." },
  { id: "v2", title: "Support macro audit", source: "support", kind: "doc", score: 0.64 },
]

afterEach(cleanup)

describe("VectorSearchPanel", () => {
  it("renders ranked results with dotmatrix scores and meters", () => {
    const { container } = render(
      <VectorSearchPanel query="quarterly revenue" results={RESULTS} />,
    )
    expect(container.querySelector('[data-slot="vector-search-panel"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="vector-result"]')).toHaveLength(2)
    expect(screen.getByText("97%")).toBeTruthy()
    expect(screen.getByText(/finance_docs · chunk/)).toBeTruthy()
    expect(
      screen.getByRole("progressbar", { name: /Score 97% for Q4 revenue/ }),
    ).toBeTruthy()
  })

  it("selects a result on click and reports it", () => {
    const onSelectResult = vi.fn()
    const { container } = render(
      <VectorSearchPanel results={RESULTS} onSelectResult={onSelectResult} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Support macro audit/ }))
    expect(onSelectResult).toHaveBeenCalledWith(RESULTS[1])
    const row = container.querySelector('[data-slot="vector-result"][data-score="64"]')
    expect(row?.getAttribute("data-selected")).toBe("true")
    expect(screen.getByText(/selected · Support macro audit/)).toBeTruthy()
  })

  it("shows an empty message without results", () => {
    render(<VectorSearchPanel results={[]} emptyMessage="Nothing matched." />)
    expect(screen.getByText("Nothing matched.")).toBeTruthy()
  })
})

describe("VectorSearchPanel example", () => {
  it("filters by score threshold and reports selection", async () => {
    const { default: Example } = await import("./examples/vector-search-panel")
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="vector-result"]')).toHaveLength(5)
    fireEvent.click(screen.getByRole("button", { name: "At least 0.90" }))
    expect(container.querySelectorAll('[data-slot="vector-result"]')).toHaveLength(2)
    fireEvent.click(screen.getByRole("button", { name: /Enterprise ARR/ }))
    expect(container.textContent).toContain("Selected: Enterprise ARR by segment")
  })
})
