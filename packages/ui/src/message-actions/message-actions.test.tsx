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
