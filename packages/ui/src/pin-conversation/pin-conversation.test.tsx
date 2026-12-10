import { cleanup, fireEvent, render, screen } from "@testing-library/react"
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
})
