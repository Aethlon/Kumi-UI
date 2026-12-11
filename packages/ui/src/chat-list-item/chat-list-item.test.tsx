import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatListItem } from "./chat-list-item"
import Example from "./examples/chat-list-item"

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
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatListItem", () => {
  it("renders title, preview, time and unread badge", () => {
    render(<ChatListItem title="Mira Chen" preview="Final draft." time="09:12" unreadCount={2} />)
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.getByText(/Final draft/)).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })
  it("shows typing label and presence when given", () => {
    render(<ChatListItem title="Mira" presence="online" typingLabel="Mira is typing" preview="hidden" />)
    expect(screen.getByText("Mira is typing")).toBeTruthy()
    expect(screen.getByLabelText("online")).toBeTruthy()
  })
  it("fires onSelect as a button", () => {
    const onSelect = vi.fn()
    render(<ChatListItem title="Mira" preview="Hi" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
  it("renders an unread dot without a count", () => {
    render(<ChatListItem title="Mira" preview="Hi" hasUnread />)
    expect(screen.getByLabelText("Unread")).toBeTruthy()
  })
  it("unread badge re-pops when the count changes", () => {
    const { container, rerender } = render(<ChatListItem title="Mira" preview="Hi" unreadCount={3} />)
    rerender(<ChatListItem title="Mira" preview="Hi" unreadCount={9} />)
    const pop = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("s02-check-pop"),
    )
    expect(pop?.textContent).toBe("9")
  })
  it("marks the static row disabled with aria and reduced opacity", () => {
    const { container } = render(<ChatListItem title="Mira" preview="Hi" disabled />)
    const row = container.querySelector('[data-slot="chat-list-item"]')
    expect(row?.getAttribute("data-disabled")).toBe("true")
    expect(row?.getAttribute("aria-disabled")).toBe("true")
    expect(row?.className).toContain("opacity-60")
  })
  it("rows carry press polish; presence dot tweens its color", () => {
    const onSelect = vi.fn()
    render(<ChatListItem title="Mira" preview="Hi" presence="online" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /Mira/ })
    expect(row.className).toContain("active:scale-[0.98]")
    const dot = screen.getByLabelText("online")
    expect(dot.className).toContain("transition-[background-color]")
  })
})

describe("ChatListItemExample living loop", () => {
  it("shows typing as the loop steps and hands over on selection", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(screen.queryByText("Mira is typing")).toBeNull()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("Mira is typing")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Mira Chen/ }))
    expect(screen.getByText("read")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
