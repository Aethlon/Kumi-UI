import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { BookmarkedMessages } from "./bookmarked-messages"
import Example from "./examples/bookmarked-messages"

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


const MESSAGES = [
  { id: "m1", author: "Agent", text: "The staging database resets nightly", meta: "07:15" },
  { id: "m2", author: "Priya", text: "Read the RFC before Thursday" },
]

describe("BookmarkedMessages", () => {
  it("renders bookmarked rows with a count and reports jumps", () => {
    const onJump = vi.fn()
    render(<BookmarkedMessages messages={MESSAGES} onJump={onJump} />)

    expect(screen.getByText("2 BOOKMARKED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to bookmarked message: the staging/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("reports unbookmarking and hides the button without onUnbookmark", () => {
    const onUnbookmark = vi.fn()
    const { rerender } = render(<BookmarkedMessages messages={MESSAGES} onUnbookmark={onUnbookmark} />)
    fireEvent.click(screen.getByRole("button", { name: /remove bookmark: read the rfc/i }))
    expect(onUnbookmark).toHaveBeenCalledWith(MESSAGES[1])

    rerender(<BookmarkedMessages messages={MESSAGES} />)
    expect(screen.queryByRole("button", { name: /remove bookmark/i })).toBeNull()
  })

  it("shows the empty label when nothing is bookmarked", () => {
    render(<BookmarkedMessages messages={[]} emptyLabel="No bookmarks yet." />)
    expect(screen.getByText("No bookmarks yet.")).toBeTruthy()
    expect(screen.getByText("0 BOOKMARKED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<BookmarkedMessages messages={MESSAGES} />)
    expect(container.querySelector('[data-slot="bookmarked-messages"]')).toBeTruthy()
  })
})

describe("BookmarkedMessages long press confirm", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("arms confirm at the threshold without removing or jumping, then the X confirms", () => {
    vi.useFakeTimers()
    const onJump = vi.fn()
    const onUnbookmark = vi.fn()
    render(<BookmarkedMessages messages={MESSAGES} onJump={onJump} onUnbookmark={onUnbookmark} />)
    const row = screen.getByRole("button", { name: /jump to bookmarked message: the staging/i })
    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    expect(row.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText(/confirm remove/i)).toBeTruthy()
    expect(onUnbookmark).not.toHaveBeenCalled()
    fireEvent.pointerUp(row)
    fireEvent.click(row)
    expect(onJump).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: /confirm remove bookmark: the staging/i }))
    expect(onUnbookmark).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("cancels on a 10px move; Escape disarms; Shift+F10 arms", () => {
    vi.useFakeTimers()
    const onUnbookmark = vi.fn()
    const { unmount } = render(
      <BookmarkedMessages messages={MESSAGES} onUnbookmark={onUnbookmark} />
    )
    const row = screen.getByRole("button", { name: /jump to bookmarked message: the staging/i })
    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(row, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByText(/confirm remove/i)).toBeNull()
    expect(onUnbookmark).not.toHaveBeenCalled()
    unmount()

    render(<BookmarkedMessages messages={MESSAGES} onUnbookmark={onUnbookmark} />)
    const row2 = screen.getByRole("button", { name: /jump to bookmarked message: the staging/i })
    fireEvent.keyDown(row2, { key: "F10", shiftKey: true })
    expect(screen.getByText(/confirm remove/i)).toBeTruthy()
    fireEvent.keyDown(row2, { key: "Escape" })
    expect(screen.queryByText(/confirm remove/i)).toBeNull()
    expect(onUnbookmark).not.toHaveBeenCalled()
  })

  it("rows carry press polish; the count badge re-pops on change", () => {
    const { rerender, container } = render(
      <BookmarkedMessages messages={MESSAGES} onUnbookmark={() => undefined} />
    )
    const row = screen.getByRole("button", { name: /jump to bookmarked message: the staging/i })
    expect(row.className).toContain("active:scale-[0.98]")
    rerender(<BookmarkedMessages messages={[MESSAGES[0]]} onUnbookmark={() => undefined} />)
    expect(container.textContent).toContain("1 BOOKMARKED")
    const countSpan = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("s02-check-pop")
    )
    expect(countSpan?.textContent).toContain("1 BOOKMARKED")
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe("BookmarkedMessagesExample living loop", () => {
  it("advances the jump target on the next step and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const host = container.querySelector("[data-autoplay]")
    expect(host?.getAttribute("data-autoplay")).toBe("on")
    expect(screen.getByText("Nothing jumped to yet")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/Jumped to: The staging database resets nightly/)).toBeTruthy()

    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
    vi.useRealTimers()
  })
})
