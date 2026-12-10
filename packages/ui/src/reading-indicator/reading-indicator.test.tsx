import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReadingIndicator } from "./reading-indicator"
import { readingIndicatorVariants } from "./reading-indicator.variants"
import Example from "./examples/reading-indicator"

describe("ReadingIndicator", () => {
  it("renders the seen state with a dotmatrix timestamp", () => {
    const { container } = render(<ReadingIndicator status="seen" timestamp="08:42" />)
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-state")).toBe("seen")
    expect(screen.getByText("Seen")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(container.querySelector("svg")).toBeTruthy()
  })

  it("renders sent and delivered labels", () => {
    const { rerender } = render(<ReadingIndicator status="sent" />)
    expect(screen.getByText("Sent")).toBeTruthy()
    rerender(<ReadingIndicator status="delivered" />)
    expect(screen.getByText("Delivered")).toBeTruthy()
  })

  it("renders the typing state with its accessible label", () => {
    const { container } = render(<ReadingIndicator status="typing" />)
    expect(screen.getByText(/Typing/)).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()
    expect(container.querySelector('[data-slot="reading-indicator-typing"]')).toBeTruthy()
  })

  it("settles the icon and label on each status change", () => {
    const { container, rerender } = render(<ReadingIndicator status="sent" />)
    const firstLabel = container.querySelector("[data-status-label]")
    const firstIcon = container.querySelector("[data-icon-status]")
    expect(firstLabel?.getAttribute("data-status-label")).toBe("sent")
    expect(firstIcon?.getAttribute("data-icon-status")).toBe("sent")
    rerender(<ReadingIndicator status="seen" />)
    const nextLabel = container.querySelector("[data-status-label]")
    const nextIcon = container.querySelector("[data-icon-status]")
    expect(nextLabel).not.toBe(firstLabel)
    expect(nextIcon).not.toBe(firstIcon)
    expect(nextLabel?.getAttribute("data-status-label")).toBe("seen")
  })

  it("reports the reduced-motion state (jsdom reports reduce)", () => {
    const { container } = render(<ReadingIndicator status="seen" />)
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-motion")).toBe("reduced")
  })

  it("keeps the timestamp tabular and the label width reserved", () => {
    const { container } = render(<ReadingIndicator status="seen" timestamp="08:42" />)
    expect(screen.getByText("08:42").className).toContain("tabular-nums")
    expect(container.querySelector("[data-status-label]")?.className).toContain("min-w-[6ch]")
  })

  it("keeps the label screen-reader only when showLabel is false", () => {
    render(<ReadingIndicator status="seen" showLabel={false} />)
    const label = screen.getByText("Seen")
    expect(label.className).toContain("sr-only")
  })

  it("variant classes use semantic tokens only", () => {
    const classes = readingIndicatorVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("text-muted-foreground/70")
    expect(classes).toContain("text-xs")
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

  it("example switcher changes the visible status", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Typing" }))
    expect(screen.getByText("Typing…")).toBeTruthy()
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-state")).toBe("typing")
    fireEvent.click(screen.getByRole("button", { name: "Delivered" }))
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-state")).toBe("delivered")
  })
})
