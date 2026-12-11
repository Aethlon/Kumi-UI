import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageToolbar } from "./message-toolbar"
import { messageToolbarVariants } from "./message-toolbar.variants"
import Example from "./examples/message-toolbar"

describe("MessageToolbar", () => {
  it("renders the label and only the actions with handlers", () => {
    render(<MessageToolbar label="NOTE-12" onReply={() => undefined} onCopy={() => undefined} />)
    expect(screen.getByText("NOTE-12")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reply" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "React" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Forward" })).toBeNull()
  })

  it("fires reply, react, and forward callbacks", () => {
    const onReply = vi.fn()
    const onReact = vi.fn()
    const onForward = vi.fn()
    render(<MessageToolbar onReply={onReply} onReact={onReact} onForward={onForward} />)
    fireEvent.click(screen.getByRole("button", { name: "Reply" }))
    fireEvent.click(screen.getByRole("button", { name: "React" }))
    fireEvent.click(screen.getByRole("button", { name: "Forward" }))
    expect(onReply).toHaveBeenCalledTimes(1)
    expect(onReact).toHaveBeenCalledTimes(1)
    expect(onForward).toHaveBeenCalledTimes(1)
  })

  it("copy reports and confirms briefly", async () => {
    const onCopy = vi.fn()
    render(<MessageToolbar copyText="Hello" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy())
  })

  it("renders children as trailing actions", () => {
    render(
      <MessageToolbar>
        <span>Extra</span>
      </MessageToolbar>
    )
    expect(screen.getByText("Extra")).toBeTruthy()
  })

  it("variant classes attach with rounded-b corners and a /35 hairline", () => {
    const classes = messageToolbarVariants({ size: "sm" })
    expect(classes).toContain("rounded-b-2xl")
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
  })

  it("example reports the last toolbar action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "React" }))
    expect(screen.getByText(/React opened for the run note/)).toBeTruthy()
  })

  it("draws the copied check on success", async () => {
    const { container } = render(<MessageToolbar copyText="Hello" onCopy={() => undefined} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy())
    const check = container.querySelector('[data-slot="message-toolbar-check"]')
    expect(check).toBeTruthy()
    expect(check?.querySelector("path")?.getAttribute("pathLength")).toBe("1")
  })

  it("example autoplay is static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as Element
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage)
      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })

  it("actions carry press polish and 44px touch height", () => {
    render(<MessageToolbar onReply={() => undefined} />)
    const reply = screen.getByRole("button", { name: "Reply" })
    expect(reply.className).toContain("active:scale-[0.98]")
    expect(reply.className).toContain("min-h-11")
  })
})

describe("MessageToolbar copy failure", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    delete (navigator as { clipboard?: unknown }).clipboard
  })

  it("reports Copy failed once when the write is rejected, then clears", async () => {
    vi.useFakeTimers()
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      configurable: true,
    })
    const onCopy = vi.fn()
    const { container } = render(<MessageToolbar copyText="Hello" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await act(async () => {})
    expect(onCopy).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Copy failed" })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="message-toolbar"]')?.getAttribute("data-copy-error")
    ).toBe("true")
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
  })
})
