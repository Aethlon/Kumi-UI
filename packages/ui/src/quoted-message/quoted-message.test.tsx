import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { QuotedMessage } from "./quoted-message"
import Example from "./examples/quoted-message"

describe("QuotedMessage", () => {
  it("renders quote block and reply body", () => {
    render(<QuotedMessage quotedAuthor="Mira" quotedTime="09:10" quotedText="Board is stale.">Refreshed it.</QuotedMessage>)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByText("Board is stale.")).toBeTruthy()
    expect(screen.getByText("Refreshed it.")).toBeTruthy()
    expect(screen.getByText("09:10")).toBeTruthy()
  })
  it("fires onJump from the jump action", () => {
    const onJump = vi.fn()
    render(<QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>)
    fireEvent.click(screen.getByRole("button", { name: /jump to original/i }))
    expect(onJump).toHaveBeenCalledTimes(1)
  })
  it("renders no jump button without a handler", () => {
    render(<QuotedMessage quotedText="Hi">Reply</QuotedMessage>)
    expect(screen.queryByRole("button")).toBeNull()
  })
})

describe("QuotedMessage long press jump", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("jumps at the threshold while the quote shows pressing progress", () => {
    vi.useFakeTimers()
    const onJump = vi.fn()
    const { container } = render(
      <QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>
    )
    const quote = container.querySelector('[data-slot="quoted-message-quote"]') as HTMLElement
    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    expect(quote.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onJump).toHaveBeenCalledTimes(1)
  })

  it("cancels on a 10px move and on Escape", () => {
    vi.useFakeTimers()
    const onJump = vi.fn()
    const { container, unmount } = render(
      <QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>
    )
    const quote = container.querySelector('[data-slot="quoted-message-quote"]') as HTMLElement
    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(quote, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onJump).not.toHaveBeenCalled()
    unmount()

    const second = render(<QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>)
    const quote2 = second.container.querySelector('[data-slot="quoted-message-quote"]') as HTMLElement
    fireEvent.pointerDown(quote2, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(quote2, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onJump).not.toHaveBeenCalled()
  })

  it("jump button carries press polish and a 44px touch target", () => {
    render(<QuotedMessage quotedText="Hi" onJump={() => undefined}>Reply</QuotedMessage>)
    const btn = screen.getByRole("button", { name: /jump to original/i })
    expect(btn.className).toContain("active:scale-[0.98]")
    expect(btn.className).toContain("min-h-11")
  })

  it("quote block deepens its tint while pressing", () => {
    vi.useFakeTimers()
    const onJump = vi.fn()
    const { container } = render(
      <QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>
    )
    const quote = container.querySelector('[data-slot="quoted-message-quote"]') as HTMLElement
    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    expect(quote.getAttribute("data-pressing")).toBe("true")
    expect(quote.className).toContain("bg-muted/80")
  })

  it("example stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText(/jumps: 00/i)).toBeTruthy()
  })
})
