import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChannelDivider } from "./channel-divider"
import { channelDividerVariants } from "./channel-divider.variants"
import Example from "./examples/channel-divider"

afterEach(cleanup)

describe("ChannelDivider", () => {
  it("renders channel name, members and unread count", () => {
    render(<ChannelDivider label="design-crit" topic="Weekly crits" memberCount={48} unreadCount={2} />)
    const divider = screen.getByRole("separator")
    expect(divider.getAttribute("aria-label")).toContain("Channel design-crit")
    expect(divider.getAttribute("aria-label")).toContain("48 members")
    expect(screen.getByText("design-crit")).toBeTruthy()
  })

  it("hides the unread badge when there are no unread messages", () => {
    const { container } = render(<ChannelDivider label="general" unreadCount={0} />)
    expect(container.querySelector('[data-slot="badge"]')).toBeNull()
  })

  it("calls onAction from the action button", () => {
    const onAction = vi.fn()
    render(<ChannelDivider label="general" actionLabel="Join" onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Join channel general" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(channelDividerVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("ChannelDividerExample", () => {
  it("toggles joined state from the divider action", () => {
    render(<Example />)
    expect(screen.getByText(/Not joined/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Join channel design-crit" }))
    expect(screen.getByText(/Joined - 0 unread/)).toBeTruthy()
  })
})
