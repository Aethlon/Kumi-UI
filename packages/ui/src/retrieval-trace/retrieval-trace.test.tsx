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
    fireEvent.click(screen.getByRole("button", { name: /Chunk 1:/ }))
    expect(onChunkSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "c1" }))
    expect(screen.getByText(/VECTOR 0.88 · KEYWORD 0.95 · SCORE 0.91/)).toBeTruthy()
  })

  it("hide-dropped toggle filters dropped chunks", () => {
    render(<RetrievalTrace query="q" chunks={CHUNKS} />)
    fireEvent.click(screen.getByRole("button", { name: "Hide dropped" }))
    expect(screen.queryByText("Legacy glass dashboard.")).toBeNull()
    expect(screen.getByText("Semantic tokens only.")).toBeTruthy()
  })

  it("example reports the expanded chunk", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Chunk 2:/ }))
    expect(screen.getByText(/LAST EXPANDED \/ C2/)).toBeTruthy()
  })
})
