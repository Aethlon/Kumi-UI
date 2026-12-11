import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageActionsBar } from "./message-actions-bar"
import { messageActionsBarVariants } from "./message-actions-bar.variants"
import Example from "./examples/message-actions-bar"

describe("MessageActionsBar", () => {
  it("renders the shared copy and feedback actions in a bordered bar", () => {
    const { container } = render(<MessageActionsBar text="Hello" />)
    const bar = container.querySelector('[data-slot="message-actions-bar"]')
    expect(bar?.className).toContain("border-border/35")
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Helpful" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Reply" })).toBeNull()
  })

  it("fires reply, copy, and feedback callbacks", async () => {
    const onReply = vi.fn()
    const onCopy = vi.fn()
    const onFeedback = vi.fn()
    render(<MessageActionsBar text="Hello" onReply={onReply} onCopy={onCopy} onFeedback={onFeedback} />)

    fireEvent.click(screen.getByRole("button", { name: "Reply" }))
    expect(onReply).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))

    fireEvent.click(screen.getByRole("button", { name: "Helpful" }))
    expect(onFeedback).toHaveBeenCalledWith("good")
  })

  it("shows regenerate only when a handler is provided", () => {
    const { rerender } = render(<MessageActionsBar text="Hello" />)
    expect(screen.queryByRole("button", { name: "Regenerate" })).toBeNull()
    rerender(<MessageActionsBar text="Hello" onRegenerate={() => undefined} />)
    expect(screen.getByRole("button", { name: "Regenerate" })).toBeTruthy()
  })

  it("disables hover reveal when revealOnHover is false", () => {
    const { container } = render(<MessageActionsBar text="Hello" revealOnHover={false} />)
    expect(container.querySelector('[data-slot="message-actions-bar"]')?.className).not.toContain(
      "group-hover/message"
    )
  })

  it("variant classes use tokens only", () => {
    const classes = messageActionsBarVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("border-transparent")
    expect(classes).not.toContain("font-bold")
  })

  it("example reports the last action", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Helpful" }))
    expect(screen.getByText(/Feedback: good/)).toBeTruthy()
  })

  it("carries a visible focus ring when the bar itself is tabbable for hold-to-pin", () => {
    const { container } = render(<MessageActionsBar text="Hello" onLongPress={() => undefined} />)
    const bar = container.querySelector('[data-slot="message-actions-bar"]')
    expect(bar?.className).toContain("focus-visible:ring-3")
    expect(bar?.className).toContain("focus-visible:ring-ring/50")
    expect(bar?.getAttribute("tabindex")).toBe("0")
  })

  it("example hands over permanently on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})

describe("MessageActionsBar long press", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("pins the bar open at the threshold and swallows the following click", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const onReply = vi.fn()
    const { container } = render(
      <MessageActionsBar text="Hello" onLongPress={onLongPress} onReply={onReply} />
    )
    const bar = container.querySelector('[data-slot="message-actions-bar"]') as HTMLElement
    expect(bar.className).toContain("md:opacity-0")
    fireEvent.pointerDown(bar, { clientX: 0, clientY: 0, button: 0 })
    expect(bar.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onLongPress).toHaveBeenCalledTimes(1)
    expect(bar.getAttribute("data-pinned-open")).toBe("true")
    expect(bar.className).not.toContain("md:opacity-0")
    fireEvent.pointerUp(bar)
    fireEvent.click(screen.getByRole("button", { name: "Reply" }))
    expect(onReply).not.toHaveBeenCalled()
  })

  it("cancels on a 10px move and on Escape", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const { container } = render(<MessageActionsBar text="Hello" onLongPress={onLongPress} />)
    const bar = container.querySelector('[data-slot="message-actions-bar"]') as HTMLElement

    fireEvent.pointerDown(bar, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(bar, { clientX: 10, clientY: 0 })
    expect(bar.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onLongPress).not.toHaveBeenCalled()

    fireEvent.pointerDown(bar, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(bar, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onLongPress).not.toHaveBeenCalled()
    expect(bar.getAttribute("data-pinned-open")).toBeNull()
  })
})
