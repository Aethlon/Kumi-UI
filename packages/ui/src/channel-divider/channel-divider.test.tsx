import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChannelDivider } from "./channel-divider"
import { channelDividerVariants } from "./channel-divider.variants"
import Example from "./examples/channel-divider"

/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts),
   which parks every autoplay loop; this helper observes the motion-allowed
   states instead. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}


afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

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

  it("advances the unread count as the loop steps, and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(screen.getByText(/Not joined - 2 unread/)).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/Not joined - 5 unread/)).toBeTruthy()

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
    vi.useRealTimers()
  })

  it("unread badge re-pops when the count changes", () => {
    const { container, rerender } = render(<ChannelDivider label="general" unreadCount={2} />)
    rerender(<ChannelDivider label="general" unreadCount={7} />)
    const pop = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("s02-check-pop"),
    )
    expect(pop?.textContent).toBe("7")
  })
})
