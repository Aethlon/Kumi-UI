import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RetrievalTrace } from "./retrieval-trace"
import Example from "./examples/retrieval-trace"

const CHUNKS = [
  { id: "c1", text: "Semantic tokens only.", score: 0.91, stage: "kept" as const, vectorScore: 0.88, keywordScore: 0.95 },
  { id: "c2", text: "Legacy glass dashboard.", score: 0.31, stage: "dropped" as const },
]

describe("RetrievalTrace", () => {
  it("prints the query, funnel, and ranked scores", () => {
    render(
      <RetrievalTrace query="Which tokens?" chunks={CHUNKS} totalMs={412} stageSummary="EMBEDDED 24 → KEPT 1 · 412MS" />,
    )
    expect(screen.getByText("Which tokens?")).toBeTruthy()
    expect(screen.getByText(/EMBEDDED 24/)).toBeTruthy()
    expect(screen.getByText("0.91")).toBeTruthy()
    expect(screen.getByText("KEPT")).toBeTruthy()
  })

  it("expanding a chunk reveals its vector/keyword split", () => {
    const onChunkSelect = vi.fn()
    render(<RetrievalTrace query="q" chunks={CHUNKS} onChunkSelect={onChunkSelect} />)
    const row = screen.getByRole("button", { name: /Chunk 1:/ })
    fireEvent.click(row)
    expect(onChunkSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "c1" }))
    expect(screen.getByText(/VECTOR 0.88 · KEYWORD 0.95 · SCORE 0.91/)).toBeTruthy()
    expect(row.getAttribute("aria-expanded")).toBe("true")

    const detail = document.getElementById(row.getAttribute("aria-controls") ?? "")
    expect(detail?.getAttribute("data-state")).toBe("open")
    expect(detail?.className).toContain("grid-rows-[1fr]")
    expect(detail?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(detail?.className).toContain("motion-reduce:transition-none")
  })

  it("collapses the detail back to a 0fr reveal without unmounting it", () => {
    render(<RetrievalTrace query="q" chunks={CHUNKS} />)
    const row = screen.getByRole("button", { name: /Chunk 1:/ })
    fireEvent.click(row)
    fireEvent.click(row)
    const detail = document.getElementById(row.getAttribute("aria-controls") ?? "")
    expect(row.getAttribute("aria-expanded")).toBe("false")
    expect(detail?.getAttribute("data-state")).toBe("closed")
    expect(detail?.getAttribute("aria-hidden")).toBe("true")
    expect(detail?.className).toContain("grid-rows-[0fr]")
    expect(screen.getByText(/VECTOR 0.88/)).toBeTruthy()
  })

  it("hide-dropped toggle filters dropped chunks", () => {
    render(<RetrievalTrace query="q" chunks={CHUNKS} />)
    const toggle = screen.getByRole("button", { name: "Hide dropped" })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-pressed")).toBe("true")
    expect(screen.queryByText("Legacy glass dashboard.")).toBeNull()
    expect(screen.getByText("Semantic tokens only.")).toBeTruthy()
  })

  it("staggers rows in on mount with reduced-motion-safe classes", () => {
    const { container } = render(<RetraceMany />)
    const rows = container.querySelectorAll("ol > li")
    expect(rows.length).toBe(3)
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.className).toContain("motion-reduce:animate-none")
    expect((rows[0] as HTMLElement).style.animationDelay).toBe("0ms")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")
    // Relevance bars grow in from zero without gating the printed score.
    const bar = container.querySelector('[role="meter"] > span')
    expect((bar as HTMLElement).style.width).toBe("91%")
  })

  it("example reports the expanded chunk", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Chunk 2:/ }))
    expect(screen.getByText(/LAST EXPANDED \/ C2/)).toBeTruthy()
  })
})

function RetraceMany() {
  return (
    <RetrievalTrace
      query="q"
      chunks={[
        ...CHUNKS,
        { id: "c3", text: "Third chunk.", score: 0.55, stage: "reranked" as const },
      ]}
    />
  )
}
