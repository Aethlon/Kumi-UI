import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PinConversation } from "./pin-conversation"
import { pinConversationVariants } from "./pin-conversation.variants"
import Example from "./examples/pin-conversation"

afterEach(cleanup)

describe("PinConversation", () => {
  it("renders an unpressed Pin button by default", () => {
    render(<PinConversation conversationName="Design crit" />)
    const button = screen.getByRole("button", { name: "Pin conversation Design crit" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
  })

  it("pins when uncontrolled and shows the badge", () => {
    const { container } = render(<PinConversation conversationName="Design crit" />)
    fireEvent.click(screen.getByRole("button", { name: "Pin conversation Design crit" }))
    const button = screen.getByRole("button", { name: "Unpin conversation Design crit" })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-slot="pin-conversation-badge"]')?.textContent).toContain("PINNED")
    fireEvent.click(button)
    expect(screen.getByRole("button", { name: "Pin conversation Design crit" })).toBeTruthy()
  })

  it("reports controlled changes without owning the value", () => {
    const onPinnedChange = vi.fn()
    render(<PinConversation pinned={false} onPinnedChange={onPinnedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Pin conversation" }))
    expect(onPinnedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Pin conversation" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("hides the badge when showBadge is false", () => {
    const { container } = render(<PinConversation pinned showBadge={false} />)
    expect(container.querySelector('[data-slot="pin-conversation-badge"]')).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(pinConversationVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("PinConversationExample", () => {
  it("toggles pinned state and badge visibility", () => {
    render(<Example />)
    expect(screen.getByText(/Not pinned/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pin conversation Design crit" }))
    expect(screen.getByText(/Pinned to top/)).toBeTruthy()
  })

  it("stages the badge exit instead of unmounting it instantly", async () => {
    const { container } = render(<PinConversation conversationName="Design crit" />)
    fireEvent.click(screen.getByRole("button", { name: "Pin conversation Design crit" }))
    const badge = container.querySelector('[data-slot="pin-conversation-badge"]')
    expect(badge?.getAttribute("data-badge-state")).toBe("in")
    fireEvent.click(screen.getByRole("button", { name: "Unpin conversation Design crit" }))
    const leaving = container.querySelector('[data-slot="pin-conversation-badge"]')
    expect(leaving?.getAttribute("data-badge-state")).toBe("leaving")
    expect(leaving?.className).toContain("s02-pop-out")
    await waitFor(() =>
      expect(container.querySelector('[data-slot="pin-conversation-badge"]')).toBeNull(),
    )
  })

  it("pin button carries press polish and a 44px touch target", () => {
    render(<PinConversation />)
    const button = screen.getByRole("button", { name: "Pin conversation" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
