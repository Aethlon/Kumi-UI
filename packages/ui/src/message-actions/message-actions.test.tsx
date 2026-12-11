/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageActions } from "./message-actions"
import Example from "./examples/message-actions"

const Story = () => <Example />

describe("message-actions", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("MessageActions feedback state", () => {
  it("toggles helpful/not-helpful pressed state with the brand tone on the good path", () => {
    const onFeedback = vi.fn()
    render(<MessageActions onFeedback={onFeedback} />)
    const helpful = screen.getByRole("button", { name: "Helpful" })
    const notHelpful = screen.getByRole("button", { name: "Not helpful" })
    expect(helpful.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(helpful)
    expect(onFeedback).toHaveBeenLastCalledWith("good")
    expect(helpful.getAttribute("aria-pressed")).toBe("true")
    expect(helpful.className).toContain("bg-brand/10")
    expect(helpful.className).toContain("text-brand")

    fireEvent.click(notHelpful)
    expect(onFeedback).toHaveBeenLastCalledWith("bad")
    expect(notHelpful.getAttribute("aria-pressed")).toBe("true")
    expect(helpful.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(notHelpful)
    expect(onFeedback).toHaveBeenLastCalledWith(null)
    expect(notHelpful.getAttribute("aria-pressed")).toBe("false")
  })

  it("fires regenerate only when the handler is provided", () => {
    const onRegenerate = vi.fn()
    const { rerender } = render(<MessageActions />)
    expect(screen.queryByRole("button", { name: "Regenerate" })).toBeNull()
    rerender(<MessageActions onRegenerate={onRegenerate} />)
    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))
    expect(onRegenerate).toHaveBeenCalledTimes(1)
  })

  it("hides on hover-reveal dynamically but stays visible on touch and focus-within", () => {
    const { container } = render(<MessageActions />)
    const row = container.querySelector('[data-slot="message-actions"]')
    expect(row?.className).toContain("md:opacity-0")
    expect(row?.className).toContain("md:group-hover/message:opacity-100")
    expect(row?.className).toContain("md:group-focus-within/message:opacity-100")
    // No ungated opacity-0 token means small/touch screens always see the row.
    expect(row?.className.split(/\s+/)).not.toContain("opacity-0")
  })

  it("example hands over permanently on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})

describe("MessageActions copy feedback", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    delete (navigator as { clipboard?: unknown }).clipboard
  })

  it("draws the success check and announces Copied (250ms stroke)", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    })
    const onCopy = vi.fn()
    const { container } = render(<MessageActions text="Hello" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    const copied = await screen.findByRole("button", { name: "Copied" })
    expect(onCopy).toHaveBeenCalledTimes(1)
    const check = container.querySelector('[data-slot="message-actions-check"]')
    expect(check).toBeTruthy()
    expect(check?.querySelector("path")?.getAttribute("pathLength")).toBe("1")
    await waitFor(() =>
      expect(check?.querySelector("path")?.getAttribute("stroke-dashoffset")).toBe("0")
    )
    expect(copied.className).toContain("active:scale-[0.98]")
    expect(copied.className).toContain("size-11")
  })

  it("shakes once and reports Copy failed when the write is rejected, then clears", async () => {
    vi.useFakeTimers()
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      configurable: true,
    })
    const onCopy = vi.fn()
    const { container } = render(<MessageActions text="Hello" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await act(async () => {})
    expect(onCopy).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Copy failed" })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="message-actions"]')?.getAttribute("data-copy-error")
    ).toBe("true")
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="message-actions"]')?.getAttribute("data-copy-error")
    ).toBeNull()
  })
})
