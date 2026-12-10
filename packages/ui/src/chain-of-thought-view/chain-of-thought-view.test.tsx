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

  it("drives the step body reveal from the open state", () => {
    const { container } = render(<ChainOfThoughtView steps={STEPS} />)
    const body = container.querySelector('[data-slot="thought-step-body"]') as HTMLElement
    expect(body.dataset.state).toBe("closed")
    expect(body.className).toContain("[grid-template-rows:0fr]")
    expect(body.className).toContain("opacity-0")
    expect(body.className).toContain("motion-reduce:transition-none")
    expect(body.getAttribute("aria-hidden")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: /Thought step 1:/ }))

    expect(body.dataset.state).toBe("open")
    expect(body.className).toContain("[grid-template-rows:1fr]")
    expect(body.className).toContain("opacity-100")
    expect(body.getAttribute("aria-hidden")).toBe("false")
  })

  it("fills the confidence meter only while its step is open", () => {
    const { container } = render(<ChainOfThoughtView steps={STEPS} />)
    const fill = container.querySelector('[data-slot="confidence-fill"]') as HTMLElement
    expect(fill.style.width).toBe("0%")
    expect(fill.className).toContain("motion-reduce:transition-none")
    fireEvent.click(screen.getByRole("button", { name: /Thought step 1:/ }))
    expect(fill.style.width).toBe("88%")
  })

  it("centers a per-step connector on the numbered nodes", () => {
    const { container } = render(<ChainOfThoughtView steps={STEPS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(STEPS.length - 1)
    const trigger = screen.getByRole("button", { name: /Thought step 1:/ })
    const node = trigger.querySelector("span[class*='size-6']")
    // Class math only (jsdom has no layout): node size-6 (24px) inside px-2/py-2 (8px) centers at 20px/20px.
    const nodeSize = Number(node?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const insetX = Number(trigger.className.match(/px-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const insetY = Number(trigger.className.match(/py-(\d+(?:\.\d+)?)/)?.[1]) * 4
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      insetX + nodeSize / 2,
    )
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(
      insetY + nodeSize / 2,
    )
    expect(rails[0]?.className).toContain("h-[calc(100%+0.25rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-1")
  })

  it("staggers step entrances and keeps a 44px touch target", () => {
    const { container } = render(<ChainOfThoughtView steps={STEPS} />)
    const rows = Array.from(container.querySelectorAll("ol > li")) as HTMLElement[]
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
    const trigger = screen.getByRole("button", { name: /Thought step 1:/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.99]")
  })
})
