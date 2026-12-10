import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ToolCallCard } from "./tool-call-card"
import Example from "./examples/tool-call-card"

const CALLS = [
  {
    id: "tc1",
    name: "git.diff",
    status: "complete" as const,
    duration: "140ms",
    summary: "3 files changed",
    args: '{ "base": "main" }',
    result: "packages/tokens/dark.css | 12 ++--",
  },
  {
    id: "tc2",
    name: "vitest.run",
    status: "error" as const,
    duration: "1.9s",
    result: "Error: Worker connection closed",
  },
]

describe("ToolCallCard", () => {
  it("toggles a call row and animates the inline reveal", () => {
    const { container } = render(<ToolCallCard calls={CALLS} />)
    const trigger = screen.getByRole("button", { name: /git.diff/ })
    const row = container.querySelector('[data-call-id="tc1"]')

    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(row?.getAttribute("data-state")).toBe("closed")

    const reveal = row?.querySelector('[data-slot="tool-call-reveal"]')
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    expect(reveal?.className).toContain("motion-reduce:transition-none")

    fireEvent.click(trigger)

    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(row?.getAttribute("data-state")).toBe("open")
    expect(reveal?.className).toContain("grid-rows-[1fr]")
    expect(reveal?.className).toContain("opacity-100")
  })

  it("copies a result and confirms on the same row", () => {
    render(<ToolCallCard calls={CALLS} />)
    fireEvent.click(screen.getAllByRole("button", { name: /Copy/ })[0])
    expect(screen.getAllByText("Copied").length).toBeGreaterThan(0)
  })

  it("offers retry on error rows and reports the call id", () => {
    const onRetry = vi.fn()
    render(<ToolCallCard calls={CALLS} onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: /Retry call/ }))
    expect(onRetry).toHaveBeenCalledWith("tc2")
  })

  it("staggers its list on mount and keeps press feedback on row triggers", () => {
    const { container } = render(<ToolCallCard calls={CALLS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: /git.diff/ }).className).toContain("active:bg-muted/70")
    expect(screen.getByRole("button", { name: /git.diff/ }).className).toContain("min-h-11")
  })

  it("renders the canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })
})
