import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CitationList } from "./citation-list"
import Example from "./examples/citation-list"

const citations = [
  { id: "c1", title: "Vector search: scoring", source: "Handbook", excerpt: "Cosine similarity with recency decay.", locator: "§4.1" },
  { id: "c2", title: "Incident 0420 postmortem", source: "Ops archive", excerpt: "Mirroring lagged 40 minutes.", year: 2025 },
]

describe("CitationList", () => {
  it("renders the claim and numbered citations", () => {
    render(<CitationList claim="Heartbeats run every 30 seconds." citations={citations} />)
    expect(screen.getByText(/Heartbeats run every 30 seconds/)).toBeTruthy()
    expect(screen.getByText("2 CITATIONS")).toBeTruthy()
    expect(screen.getByText("Vector search: scoring")).toBeTruthy()
  })

  it("highlights and reports focus on hover", () => {
    const onCitationFocus = vi.fn()
    const { container } = render(
      <CitationList citations={citations} onCitationFocus={onCitationFocus} />,
    )
    const second = container.querySelectorAll('[data-slot="citation-list-item"]')[1]
    expect(second).toBeTruthy()
    fireEvent.mouseEnter(second as Element)
    expect(onCitationFocus).toHaveBeenCalledWith(expect.objectContaining({ id: "c2" }), 1)
    expect(screen.getByText(/FOCUSING \[2\]/)).toBeTruthy()
  })

  it("fades the claim marker in when focus moves", () => {
    const { container } = render(<CitationList claim="A claim." citations={citations} />)
    const second = container.querySelectorAll('[data-slot="citation-list-item"]')[1]
    fireEvent.mouseEnter(second as Element)
    const marker = container.querySelector("p .s02-overlay-in")
    expect(marker?.textContent).toBe("2")
    expect(second?.getAttribute("data-active")).toBe("true")
  })

  it("shows an empty state without citations", () => {
    render(<CitationList citations={[]} />)
    expect(screen.getByText("No citations attached yet.")).toBeTruthy()
  })
})

describe("CitationListExample", () => {
  it("focuses a citation from its toggle and hands over on press", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/HOVER, TAP, OR TAB/)).toBeTruthy()
    const toggles = screen.getAllByRole("button", { name: "SHOW CONTEXT" })
    fireEvent.focus(toggles[1])
    expect(screen.getByText(/FOCUSED · VECTOR SEARCH: SCORING/)).toBeTruthy()
    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as Element)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })
})
