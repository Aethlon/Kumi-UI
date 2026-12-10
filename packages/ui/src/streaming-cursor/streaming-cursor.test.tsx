import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StreamingCursor } from "./streaming-cursor"
import { streamingCursorVariants } from "./streaming-cursor.variants"
import Example from "./examples/streaming-cursor"

describe("StreamingCursor", () => {
  it("renders a bar caret by default", () => {
    const { container } = render(<StreamingCursor />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.getAttribute("data-cursor")).toBe("bar")
    expect(cursor).toBeTruthy()
  })

  it("renders each shape and tone from variants", () => {
    const { rerender, container } = render(<StreamingCursor cursor="block" tone="muted" />)
    expect(container.querySelector('[data-slot="streaming-cursor"]')?.getAttribute("data-cursor")).toBe("block")
    rerender(<StreamingCursor cursor="underline" tone="foreground" size="lg" />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.getAttribute("data-cursor")).toBe("underline")
    expect(cursor?.className).toContain("bg-foreground")
  })

  it("exposes an accessible label when one is given", () => {
    render(<StreamingCursor label="Composing reply" />)
    expect(screen.getByRole("img", { name: "Composing reply" })).toBeTruthy()
  })

  it("variant classes stay token-only", () => {
    const classes = streamingCursorVariants({ cursor: "dot", tone: "brand", size: "sm" })
    expect(classes).toContain("bg-brand")
    expect(classes).not.toContain("font-bold")
  })

  it("example shape switcher updates the caret", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Block" }))
    const cursors = container.querySelectorAll('[data-slot="streaming-cursor"]')
    expect(cursors.length).toBeGreaterThan(0)
    expect(cursors[0]?.getAttribute("data-cursor")).toBe("block")
  })

  it("breathes by default and parks with no loop class when inactive", () => {
    const { container, rerender } = render(<StreamingCursor cursor="bar" />)
    const active = container.querySelector('[data-slot="streaming-cursor"]')
    expect(active?.className).toContain("s02-breathe")
    expect(active?.className).toContain("motion-reduce:animate-none")
    expect(active?.getAttribute("data-active")).toBe("true")
    expect(active?.getAttribute("data-parked")).toBeNull()
    rerender(<StreamingCursor cursor="bar" active={false} />)
    const parked = container.querySelector('[data-slot="streaming-cursor"]')
    expect(parked?.className).not.toContain("s02-breathe")
    expect(parked?.className).not.toContain("s02-caret-blink")
    expect(parked?.getAttribute("data-active")).toBeNull()
    expect(parked?.getAttribute("data-parked")).toBe("true")
  })

  it("reports the reduced-motion state (jsdom reports reduce)", () => {
    const { container } = render(<StreamingCursor cursor="bar" />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.getAttribute("data-motion")).toBe("reduced")
  })

  it("blinks the block caret instead of breathing it", () => {
    const { container } = render(<StreamingCursor cursor="block" />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.className).toContain("s02-caret-blink")
    expect(cursor?.className).not.toContain("s02-breathe")
  })

  it("reserves its box while parked so surrounding text never shifts", () => {
    const { container } = render(<StreamingCursor cursor="dot" active={false} />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.className).toContain("inline-block")
    expect(cursor?.className).toContain("shrink-0")
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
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
})
