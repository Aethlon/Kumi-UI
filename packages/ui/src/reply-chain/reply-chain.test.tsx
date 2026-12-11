import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ReplyChain } from "./reply-chain"
import Example from "./examples/reply-chain"

const ITEMS = [
  { id: "a", author: "Mira", text: "First", time: "09:10" },
  { id: "b", author: "You", text: "Second", time: "09:12" },
]

describe("ReplyChain", () => {
  it("renders ordered items with depth labels and last as current", () => {
    const { container } = render(<ReplyChain items={ITEMS} />)
    expect(screen.getByText("First")).toBeTruthy()
    expect(screen.getByText("Second")).toBeTruthy()
    expect(screen.getByText(/depth 01/i)).toBeTruthy()
    expect(container.querySelector('[data-current="true"]')?.textContent).toContain("Second")
  })
  it("runs the connector through the avatar centers", () => {
    const { container } = render(<ReplyChain items={ITEMS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(ITEMS.length - 1)
    const avatar = container.querySelector('li span[class*="size-6"]')
    // Class math only (jsdom has no layout): avatar mt-0.5 size-6 (24px) centers at 12px/14px.
    const avatarSize = Number(avatar?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const centerY = Number(avatar?.className.match(/mt-(\d+(?:\.\d+)?)/)?.[1]) * 4 + avatarSize / 2
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      avatarSize / 2,
    )
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(centerY)
    // Rows stack with no gap (pb-3 lives inside the row), so h-full ends on the next center.
    expect(rails[0]?.className).toContain("h-full")
  })

  it("selects an item when interactive", () => {
    const onSelect = vi.fn()
    render(<ReplyChain items={ITEMS} currentId="a" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Second/ }))
    expect(onSelect).toHaveBeenCalledWith("b")
  })
  it("renders children when no items are given", () => {
    render(<ReplyChain><p>Fallback chain</p></ReplyChain>)
    expect(screen.getByText("Fallback chain")).toBeTruthy()
  })
  it("example stays static under reduced motion and hands over on select", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(container.querySelector('[data-current="true"]')?.textContent).toContain("Confirmed")
    fireEvent.click(screen.getByRole("button", { name: /Can we ship at noon/i }))
    expect(container.querySelector('[data-autoplay]')?.getAttribute("data-autoplay")).toBe(
      "handed-over"
    )
    expect(container.querySelector('[data-current="true"]')?.textContent).toContain("ship at noon")
  })
})

describe("ReplyChain long press select", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("selects at the threshold and swallows the following click (no double fire)", () => {
    vi.useFakeTimers()
    const onSelect = vi.fn()
    render(<ReplyChain items={ITEMS} currentId="a" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /Second/ })
    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    expect(row.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith("b")
    fireEvent.pointerUp(row)
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("cancels on a 10px move and on Escape; Shift+F10 selects", () => {
    vi.useFakeTimers()
    const onSelect = vi.fn()
    const { unmount } = render(<ReplyChain items={ITEMS} currentId="a" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /Second/ })

    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(row, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onSelect).not.toHaveBeenCalled()

    fireEvent.pointerDown(row, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(row, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onSelect).not.toHaveBeenCalled()
    unmount()

    render(<ReplyChain items={ITEMS} currentId="a" onSelect={onSelect} />)
    fireEvent.keyDown(screen.getByRole("button", { name: /Second/ }), { key: "F10", shiftKey: true })
    expect(onSelect).toHaveBeenCalledWith("b")
  })

  it("rows carry press polish", () => {
    render(<ReplyChain items={ITEMS} onSelect={() => undefined} />)
    const row = screen.getByRole("button", { name: /First/ })
    expect(row.className).toContain("active:scale-[0.98]")
    expect(row.className).toContain("min-h-11")
  })
})
