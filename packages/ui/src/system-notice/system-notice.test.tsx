import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SystemNotice } from "./system-notice"
import Example from "./examples/system-notice"

describe("SystemNotice", () => {
  it("renders children between hairline rules", () => {
    const { container } = render(<SystemNotice>Today</SystemNotice>)
    expect(container.querySelector('[data-slot="system-notice"]')).toBeTruthy()
    expect(screen.getByText("Today")).toBeTruthy()
    expect(screen.getByRole("note")).toBeTruthy()
  })

  it("falls back to the text prop when there are no children", () => {
    render(<SystemNotice text="Conversation encrypted" />)
    expect(screen.getByText("Conversation encrypted")).toBeTruthy()
  })

  it("keeps the icon decorative and settles changed text with an eased entrance", () => {
    const { container, rerender } = render(
      <SystemNotice icon={<span data-testid="glyph" />}>Today</SystemNotice>,
    )
    const glyph = screen.getByTestId("glyph")
    expect(glyph.parentElement?.getAttribute("aria-hidden")).toBe("true")
    const first = container.querySelector('[data-slot="system-notice"] > span:nth-child(2)')
    expect(first?.className).toContain("motion-reduce:animate-none")
    rerender(<SystemNotice>Maya joined</SystemNotice>)
    const next = container.querySelector('[data-slot="system-notice"] > span:nth-child(2)')
    expect(next).not.toBe(first)
    expect(screen.getByText("Maya joined")).toBeTruthy()
  })
})

describe("SystemNoticeExample", () => {
  it("autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Today")).toBeTruthy()
    expect(screen.getByText(/notice 01 \/ 03/)).toBeTruthy()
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
})
