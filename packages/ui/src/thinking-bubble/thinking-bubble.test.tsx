import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThinkingBubble } from "./thinking-bubble"
import Example from "./examples/thinking-bubble"

describe("ThinkingBubble", () => {
  it("renders one status region, three dots and the accessible label", () => {
    const { container } = render(<ThinkingBubble sender="Assistant" avatarLabel="AI" />)
    expect(screen.getByRole("status")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]").length).toBe(3)
    expect(container.querySelector(".sr-only")?.textContent).toBe("Thinking")
    // With a sender header the visible label is suppressed; the sr-only text carries it.
    expect(container.querySelector('[data-slot="thinking-bubble-label"]')).toBeNull()
  })

  it("settles the label statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<ThinkingBubble label="Reading sources" />)
    const root = container.querySelector('[data-slot="thinking-bubble"]')
    expect(root?.getAttribute("data-motion")).toBe("static")
    const label = container.querySelector('[data-slot="thinking-bubble-label"]')
    expect(label?.getAttribute("data-motion")).toBe("static")
    expect(label?.getAttribute("aria-hidden")).toBe("true")
    expect(label?.textContent).toContain("Reading sources")
    expect(
      container.querySelector('[data-slot="thinking-bubble-dots"]')?.getAttribute("data-motion"),
    ).toBe("static")
  })

  it("keeps the sr-only final label as the only announced carrier", () => {
    const { container } = render(<ThinkingBubble label="Reading sources" />)
    const status = screen.getByRole("status")
    expect(status.querySelector(".sr-only")?.textContent).toBe("Reading sources")
    // Visible glyphs and dots are decoration behind the sr-only text.
    expect(
      container.querySelector('[data-slot="thinking-bubble-label"]')?.getAttribute("aria-hidden"),
    ).toBe("true")
    expect(
      container.querySelector('[data-slot="thinking-bubble-dots"]')?.getAttribute("aria-hidden"),
    ).toBe("true")
  })

  it("keeps elapsed time as a dotmatrix decoration", () => {
    render(<ThinkingBubble elapsedLabel="00:03" />)
    const elapsed = screen.getByText("00:03")
    expect(elapsed.className).toContain("font-dotmatrix")
    expect(elapsed.getAttribute("aria-hidden")).toBe("true")
  })

  it("marks the paused state and holds the dot wave", () => {
    const { container } = render(<ThinkingBubble paused />)
    const root = container.querySelector('[data-slot="thinking-bubble"]')
    expect(root?.getAttribute("data-paused")).toBe("true")
    expect(root?.getAttribute("data-motion")).toBe("paused")
    expect(
      container.querySelector('[data-slot="thinking-bubble-dots"]')?.getAttribute("data-motion"),
    ).toBe("static")
  })

  it("hides the visible label when showLabel is false", () => {
    const { container } = render(<ThinkingBubble sender="Assistant" showLabel={false} />)
    expect(container.querySelector('[data-slot="thinking-bubble-label"]')).toBeNull()
    expect(container.querySelector(".sr-only")?.textContent).toBe("Thinking")
  })

  it("hands the example loop over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-example='thinking-bubble']")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance phase" }))
    expect(
      container
        .querySelector("[data-example='thinking-bubble']")
        ?.getAttribute("data-handover"),
    ).toBe("true")
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("example autoplay pauses on hover and hands over on pointer down", () => {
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
      expect(
        container.querySelector('[data-slot="thinking-bubble"]')?.getAttribute("data-paused"),
      ).toBe("true")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
