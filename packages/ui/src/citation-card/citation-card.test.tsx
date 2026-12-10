import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CitationCard } from "./citation-card"

const base = {
  index: 3,
  title: "Vector search: scoring",
  source: "Handbook · Engineering",
  excerpt:
    "Relevance is cosine similarity with a recency decay of 0.02 per hour; decay is applied after the candidate cutoff of 200 documents.",
  url: "https://example.com/vector/scoring",
  locator: "p. 12",
  year: 2026,
}

describe("CitationCard", () => {
  it("renders index, title, source, locator and excerpt", () => {
    render(<CitationCard {...base} />)
    expect(screen.getByText("Vector search: scoring")).toBeTruthy()
    expect(screen.getByText(/Handbook · Engineering · 2026 · p\. 12/)).toBeTruthy()
    expect(screen.getByText(/cosine similarity/)).toBeTruthy()
  })

  it("expands the excerpt context on toggle", () => {
    render(<CitationCard {...base} />)
    fireEvent.click(screen.getByRole("button", { name: "SHOW CONTEXT" }))
    expect(screen.getByRole("button", { name: "SHOW LESS" })).toBeTruthy()
  })

  it("marks highlighted citations", () => {
    const { container } = render(<CitationCard {...base} highlighted />)
    expect(container.querySelector('[data-slot="citation-card"][data-highlighted]')).toBeTruthy()
  })

  it("omits the open link when no url is given", () => {
    const { url: _url, ...rest } = base
    render(<CitationCard {...rest} />)
    expect(screen.queryByText("OPEN SOURCE")).toBeNull()
  })
})
