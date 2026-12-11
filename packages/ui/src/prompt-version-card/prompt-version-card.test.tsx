import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptVersionCard } from "./prompt-version-card"
import Example from "./examples/prompt-version-card"

const VERSIONS = [
  { version: 5, label: "Stricter citations", score: 0.94, active: true },
  { version: 4, label: "Balanced tone", score: 0.91 },
  { version: 3, label: "Shorter answers", score: 0.88 },
]

describe("PromptVersionCard", () => {
  it("renders revisions with the active badge and scores", () => {
    const { container } = render(<PromptVersionCard versions={VERSIONS} />)
    expect(container.querySelector('[data-slot="prompt-version-card"]')).toBeTruthy()
    expect(screen.getByText("Active")).toBeTruthy()
    expect(screen.getByText("94%")).toBeTruthy()
    expect(screen.getByText(/3 REVISIONS/)).toBeTruthy()
  })

  it("selects a revision and reports it", () => {
    const onSelect = vi.fn()
    render(<PromptVersionCard versions={VERSIONS} onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /Balanced tone/ })
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ version: 4 }))
    expect(row.getAttribute("aria-pressed")).toBe("true")
  })

  it("shows the diff summary when provided", () => {
    render(<PromptVersionCard versions={VERSIONS} diffSummary="+24 −18 vs previous" />)
    expect(screen.getByText(/vs previous/)).toBeTruthy()
  })

  it("example readout follows the selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Shorter answers/ }))
    expect(screen.getByText(/SELECTED v3/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
