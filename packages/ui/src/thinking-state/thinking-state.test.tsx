import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThinkingState } from "./thinking-state"
import Example from "./examples/thinking-state"

const STEPS = ["Verified backoff jitter.", "Traced duplicate headers.", "Preparing the diff."]

describe("ThinkingState", () => {
  it("renders the header, sources, steps and a printed Running word", () => {
    const { container } = render(
      <ThinkingState title="Reasoning" sources={["retry.ts"]} steps={STEPS} elapsedSeconds={6} />,
    )
    expect(container.querySelector('[data-slot="thinking-state"]')).toBeTruthy()
    expect(screen.getByText("Reasoning")).toBeTruthy()
    expect(screen.getByText("retry.ts")).toBeTruthy()
    expect(screen.getByText(STEPS[0] as string)).toBeTruthy()
    // The pill shows elapsed seconds; the status word is printed for AT.
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("6s")).toBeTruthy()
  })

  it("collapses and expands with staged grid state", () => {
    const { container } = render(<ThinkingState steps={STEPS} />)
    const root = container.querySelector('[data-slot="thinking-state"]')
    const panel = container.querySelector('[data-slot="thinking-state-panel"]')
    const toggle = screen.getByRole("button", { expanded: true })
    expect(root?.getAttribute("data-open")).toBe("true")
    expect(panel?.className).toContain("[grid-template-rows:1fr]")
    expect(toggle.getAttribute("aria-controls")).toBe(panel?.id)
    expect(panel?.id).toBeTruthy()

    fireEvent.click(toggle)
    expect(screen.getByRole("button", { expanded: false })).toBeTruthy()
    expect(root?.getAttribute("data-open")).toBeNull()
    expect(panel?.className).toContain("[grid-template-rows:0fr]")
    expect(panel?.className).toContain("opacity-0")
  })

  it("reports the done state without a spinner", () => {
    const { container } = render(<ThinkingState steps={STEPS} active={false} />)
    const root = container.querySelector('[data-slot="thinking-state"]')
    expect(root?.getAttribute("data-active")).toBeNull()
    expect(screen.getByText("Done")).toBeTruthy()
  })

  it("parks the elapsed timer under reduced motion (jsdom default)", () => {
    const { container } = render(<ThinkingState steps={STEPS} elapsedSeconds={4} />)
    const root = container.querySelector('[data-slot="thinking-state"]')
    expect(root?.getAttribute("data-motion")).toBe("reduced")
    expect(screen.getByText("4s")).toBeTruthy()
  })
})

describe("ThinkingStateExample", () => {
  it("autoplay stays static on the first phase under reduced motion", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/phase 01 \/ 04 · Running · 1 step/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })

  it("header toggle still works after handover", () => {
    render(<Example />)
    const toggle = screen.getByRole("button", { expanded: true })
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { expanded: false })).toBeTruthy()
  })
})
