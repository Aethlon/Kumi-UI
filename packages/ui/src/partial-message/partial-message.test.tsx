import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PartialMessage } from "./partial-message"
import { partialMessageVariants } from "./partial-message.variants"
import Example from "./examples/partial-message"

describe("PartialMessage", () => {
  it("renders partial text with a trailing cursor and status label", () => {
    const { container } = render(<PartialMessage text="Drafting the summ" />)
    expect(container.textContent).toContain("Drafting the summ")
    expect(screen.getByText("Still sending…")).toBeTruthy()
    expect(container.querySelector('[data-slot="streaming-cursor"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="partial-message"]')?.getAttribute("data-state")).toBe("partial")
  })

  it("staggers words on mount and keeps settled words across appends", () => {
    const { container, rerender } = render(<PartialMessage text="alpha beta" />)
    const words = () => container.querySelectorAll("[data-partial-word]")
    expect(words().length).toBe(2)
    expect(words()[0]?.className).toContain("animate-[s02-item-in_240ms_var(--ease-snappy)_both]")
    expect(words()[0]?.className).toContain("motion-reduce:animate-none")
    const first = words()[0]
    rerender(<PartialMessage text="alpha beta gamma" />)
    expect(words().length).toBe(3)
    expect(words()[0]).toBe(first)
  })

  it("reports the reduced-motion state (jsdom reports reduce)", () => {
    const { container } = render(<PartialMessage text="Drafting" />)
    expect(container.querySelector('[data-slot="partial-message"]')?.getAttribute("data-motion")).toBe("reduced")
  })

  it("settles a changed status label with a keyed fade", () => {
    const { container, rerender } = render(<PartialMessage text="Drafting" />)
    const first = container.querySelector("[data-partial-label]")
    expect(first?.className).toContain("s02-overlay-in")
    rerender(<PartialMessage text="Drafting" label="Receiving" />)
    const second = container.querySelector("[data-partial-label]")
    expect(second).not.toBe(first)
    expect(second?.textContent).toBe("Receiving")
  })

  it("renders an accessible progress bar when progress is set", () => {
    const { container } = render(<PartialMessage text="Half there" progress={40} label="Receiving" />)
    const bar = screen.getByRole("progressbar", { name: "Receiving" })
    expect(bar.getAttribute("aria-valuenow")).toBe("40")
    expect(screen.getByText("40%")).toBeTruthy()
    const fill = container.querySelector("[data-slot='partial-message-fill']") as HTMLElement
    expect(fill.style.width).toBe("40%")
    expect(fill.getAttribute("data-progress")).toBe("40")
  })

  it("clamps progress into the 0–100 range", () => {
    render(<PartialMessage text="Over" progress={140} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
  })

  it("prefers children over text and can hide the cursor", () => {
    const { container } = render(
      <PartialMessage text="ignored" showCursor={false}>
        Custom partial
      </PartialMessage>
    )
    expect(screen.getByText(/Custom partial/)).toBeTruthy()
    expect(screen.queryByText(/ignored/)).toBeNull()
    expect(container.querySelector('[data-slot="streaming-cursor"]')).toBeNull()
    expect(container.querySelector("[data-partial-word]")).toBeNull()
  })

  it("variant classes use tokens only", () => {
    const classes = partialMessageVariants({ variant: "muted", size: "lg" })
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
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

  it("example grows the partial text chunk by chunk", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add chunk" }))
    expect(screen.getByText(/60% received/)).toBeTruthy()
  })
})
