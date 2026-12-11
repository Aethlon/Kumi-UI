import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { StarredMessages } from "./starred-messages"
import Example from "./examples/starred-messages"

const MESSAGES = [
  { id: "m1", author: "Priya", text: "The winning pricing line is option B", meta: "11:02" },
  { id: "m2", author: "You", text: "Ask Legal about the DPA clause" },
]

describe("StarredMessages", () => {
  it("renders starred rows with a count and reports jumps", () => {
    const onJump = vi.fn()
    render(<StarredMessages messages={MESSAGES} onJump={onJump} />)

    expect(screen.getByText("2 STARRED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to starred message: the winning/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("reports unstarring and hides the button without onUnstar", () => {
    const onUnstar = vi.fn()
    const { rerender } = render(<StarredMessages messages={MESSAGES} onUnstar={onUnstar} />)
    fireEvent.click(screen.getByRole("button", { name: /unstar message: ask legal/i }))
    expect(onUnstar).toHaveBeenCalledWith(MESSAGES[1])

    rerender(<StarredMessages messages={MESSAGES} />)
    expect(screen.queryByRole("button", { name: /unstar message/i })).toBeNull()
  })

  it("shows the empty label when nothing is starred", () => {
    render(<StarredMessages messages={[]} emptyLabel="No stars yet." />)
    expect(screen.getByText("No stars yet.")).toBeTruthy()
    expect(screen.getByText("0 STARRED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StarredMessages messages={MESSAGES} />)
    expect(container.querySelector('[data-slot="starred-messages"]')).toBeTruthy()
  })

  it("example stays static under reduced motion and hands over on jump", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    fireEvent.click(
      screen.getByRole("button", { name: /jump to starred message: the winning/i })
    )
    expect(screen.getByRole("status").textContent).toContain("winning pricing line")
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over"
    )
  })
})

describe("StarredMessages long press confirm", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("arms confirm at the threshold without unstarring or jumping, then the X confirms", () => {
    vi.useFakeTimers()
    const onJump = vi.fn()
    const onUnstar = vi.fn()
    render(<StarredMessages messages={MESSAGES} onJump={onJump} onUnstar={onUnstar} />)
    const row = screen.getByRole("button", { name: /jump to starred message: the winning/i })
    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    expect(row.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText(/confirm unstar/i)).toBeTruthy()
    expect(onUnstar).not.toHaveBeenCalled()
    fireEvent.pointerUp(row)
    fireEvent.click(row)
    expect(onJump).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: /confirm unstar message: the winning/i }))
    expect(onUnstar).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("cancels on a 10px move; Escape disarms; Shift+F10 arms", () => {
    vi.useFakeTimers()
    const onUnstar = vi.fn()
    const { unmount } = render(<StarredMessages messages={MESSAGES} onUnstar={onUnstar} />)
    const row = screen.getByRole("button", { name: /jump to starred message: the winning/i })
    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(row, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByText(/confirm unstar/i)).toBeNull()
    expect(onUnstar).not.toHaveBeenCalled()
    unmount()

    render(<StarredMessages messages={MESSAGES} onUnstar={onUnstar} />)
    const row2 = screen.getByRole("button", { name: /jump to starred message: the winning/i })
    fireEvent.keyDown(row2, { key: "F10", shiftKey: true })
    expect(screen.getByText(/confirm unstar/i)).toBeTruthy()
    fireEvent.keyDown(row2, { key: "Escape" })
    expect(screen.queryByText(/confirm unstar/i)).toBeNull()
    expect(onUnstar).not.toHaveBeenCalled()
  })

  it("rows carry press polish; the count badge re-pops on change", () => {
    const { rerender, container } = render(
      <StarredMessages messages={MESSAGES} onUnstar={() => undefined} />
    )
    const row = screen.getByRole("button", { name: /jump to starred message: the winning/i })
    expect(row.className).toContain("active:scale-[0.98]")
    rerender(<StarredMessages messages={[MESSAGES[0]]} onUnstar={() => undefined} />)
    expect(container.textContent).toContain("1 STARRED")
    const countSpan = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("s02-check-pop")
    )
    expect(countSpan?.textContent).toContain("1 STARRED")
  })
})
