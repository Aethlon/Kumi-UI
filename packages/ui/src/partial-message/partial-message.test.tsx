import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PartialMessage } from "./partial-message"
import { partialMessageVariants } from "./partial-message.variants"
import Example from "./examples/partial-message"

describe("PartialMessage", () => {
  it("renders partial text with a trailing cursor and status label", () => {
    const { container } = render(<PartialMessage text="Drafting the summ" />)
    expect(screen.getByText(/Drafting the summ/)).toBeTruthy()
    expect(screen.getByText("Still sending…")).toBeTruthy()
    expect(container.querySelector('[data-slot="streaming-cursor"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="partial-message"]')?.getAttribute("data-state")).toBe("partial")
  })

  it("renders an accessible progress bar when progress is set", () => {
    render(<PartialMessage text="Half there" progress={40} label="Receiving" />)
    const bar = screen.getByRole("progressbar", { name: "Receiving" })
    expect(bar.getAttribute("aria-valuenow")).toBe("40")
    expect(screen.getByText("40%")).toBeTruthy()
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
  })

  it("variant classes use tokens only", () => {
    const classes = partialMessageVariants({ variant: "muted", size: "lg" })
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
  })

  it("example grows the partial text chunk by chunk", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add chunk" }))
    expect(screen.getByText(/60% received/)).toBeTruthy()
  })
})
