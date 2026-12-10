import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StatusIndicator } from "./status-indicator"
import Example from "./examples/status-indicator"

describe("status-indicator", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="status-indicator"]')).toHaveLength(5)
  })

  it("prints every status word next to its dot", () => {
    const { container, rerender } = render(<StatusIndicator status="online" />)
    const root = () => container.querySelector('[data-slot="status-indicator"]') as HTMLElement
    expect(root().getAttribute("data-status")).toBe("online")
    expect(screen.getByText("Online")).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()

    rerender(<StatusIndicator status="error" />)
    expect(root().getAttribute("data-status")).toBe("error")
    expect(screen.getByText("Error")).toBeTruthy()
  })

  it("keeps the dot color-tweened and the label animated", () => {
    const { container } = render(<StatusIndicator status="running" />)
    const dot = container.querySelector('[data-slot="status-indicator-dot"]') as HTMLElement
    expect(dot.className).toContain("bg-brand")
    expect(dot.className).toContain("transition-[background-color,opacity]")
    expect(dot.className).toContain("s02-breathe")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })

  it("hides the word visually but not from screen readers when showLabel is false", () => {
    render(<StatusIndicator status="paused" showLabel={false} />)
    expect(screen.getByText("Paused").className).toContain("sr-only")
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Cycle statuses" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
