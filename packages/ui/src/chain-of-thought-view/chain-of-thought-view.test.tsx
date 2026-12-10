import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChainOfThoughtView } from "./chain-of-thought-view"
import Example from "./examples/chain-of-thought-view"

const STEPS = [
  { id: "t1", title: "Frame the question", thought: "Scoped it.", durationMs: 640, confidence: 88 },
  { id: "t2", title: "Verify the edge case", thought: "Checked the notes.", durationMs: 1120, toolRefs: ["search"] },
]

describe("ChainOfThoughtView", () => {
  it("prints durations and tool counts in dot-matrix", () => {
    render(<ChainOfThoughtView steps={STEPS} />)
    expect(screen.getByText(/640MS · CONFIDENCE 88%/)).toBeTruthy()
    expect(screen.getByText(/1.12S · 1 TOOL/)).toBeTruthy()
    expect(screen.getByText(/2 STEPS · 1.76S/)).toBeTruthy()
  })

  it("expanding a step reveals its thought, confidence meter, and tool refs", () => {
    const onToggleStep = vi.fn()
    render(<ChainOfThoughtView steps={STEPS} onToggleStep={onToggleStep} />)
    fireEvent.click(screen.getByRole("button", { name: /Thought step 1:/ }))
    expect(onToggleStep).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }), true)
    expect(screen.getByText("Scoped it.")).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Confidence 88" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Thought step 2:/ }))
    expect(screen.getByText("Checked the notes.")).toBeTruthy()
    expect(screen.getByText("search")).toBeTruthy()
  })

  it("expand all opens every step and reports toggles in the example", () => {
    render(<Example />)
    expect(screen.getByText(/Grounded on the token guide/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    expect(screen.getByText(/counterexample to the historical record/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Collapse all" })).toBeTruthy()
  })
})
