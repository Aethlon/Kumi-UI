import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PinnedMessages } from "./pinned-messages"
import Example from "./examples/pinned-messages"

const MESSAGES = [
  { id: "m1", author: "Priya", text: "Cutover is Friday 16:00 UTC", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU" },
]

describe("PinnedMessages", () => {
  it("renders pinned rows with a count and reports jumps", () => {
    const onJump = vi.fn()
    render(<PinnedMessages messages={MESSAGES} onJump={onJump} />)

    expect(screen.getByText("2 PINNED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to pinned message: cutover/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("reports unpinning and hides the button without onUnpin", () => {
    const onUnpin = vi.fn()
    const { rerender } = render(<PinnedMessages messages={MESSAGES} onUnpin={onUnpin} />)
    fireEvent.click(screen.getByRole("button", { name: /unpin message: backfill/i }))
    expect(onUnpin).toHaveBeenCalledWith(MESSAGES[1])

    rerender(<PinnedMessages messages={MESSAGES} />)
    expect(screen.queryByRole("button", { name: /unpin message/i })).toBeNull()
  })

  it("shows the empty label when nothing is pinned", () => {
    render(<PinnedMessages messages={[]} emptyLabel="No pins yet." />)
    expect(screen.getByText("No pins yet.")).toBeTruthy()
    expect(screen.getByText("0 PINNED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<PinnedMessages messages={MESSAGES} />)
    expect(container.querySelector('[data-slot="pinned-messages"]')).toBeTruthy()
  })

  it("jump rows carry press polish, settle in, and report the count", () => {
    const { container } = render(<PinnedMessages messages={MESSAGES} onJump={() => undefined} />)
    const jump = screen.getByRole("button", { name: /jump to pinned message: cutover/i })
    expect(jump.className).toContain("active:scale-[0.98]")
    expect(jump.className).toContain("min-h-11")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="pinned-messages"]')?.getAttribute("data-count")).toBe("2")
  })
})

describe("PinnedMessagesExample", () => {
  it("jumps and unpins from the example itself", () => {
    render(<Example />)
    expect(screen.getByText("3 PINNED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to pinned message: staging/i }))
    expect(screen.getByText(/Jumped to: Staging resets/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /unpin message: staging/i }))
    expect(screen.getByText("2 PINNED")).toBeTruthy()
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
