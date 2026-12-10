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
    render(<ReadingIndicator status="typing" />)
    expect(screen.getByText(/Typing/)).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()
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

  it("example switcher changes the visible status", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Typing" }))
    expect(screen.getByText("Typing…")).toBeTruthy()
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-state")).toBe("typing")
    fireEvent.click(screen.getByRole("button", { name: "Delivered" }))
    expect(container.querySelector('[data-slot="reading-indicator"]')?.getAttribute("data-state")).toBe("delivered")
  })
})
