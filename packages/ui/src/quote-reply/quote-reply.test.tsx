/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { QuoteReply } from "./quote-reply"
import Example from "./examples/quote-reply"

const Story = () => <Example />

describe("quote-reply", () => {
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

describe("QuoteReply long press reveal", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("reveals and focuses Remove at the threshold without removing", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(
      <QuoteReply author="Maya Chen" text="Thursday works" onRemove={onRemove} />
    )
    const quote = container.querySelector('[data-slot="quote-reply"]') as HTMLElement
    const remove = screen.getByRole("button", { name: /remove quoted message/i })
    expect(remove.className).toContain("size-11")
    expect(remove.className).toContain("active:scale-[0.98]")
    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    expect(quote.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onRemove).not.toHaveBeenCalled()
    expect(quote.getAttribute("data-revealed")).toBe("true")
    expect(document.activeElement).toBe(remove)
  })

  it("cancels on a 10px move; Escape clears the reveal", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(
      <QuoteReply author="Maya Chen" text="Thursday works" onRemove={onRemove} />
    )
    const quote = container.querySelector('[data-slot="quote-reply"]') as HTMLElement

    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(quote, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(quote.getAttribute("data-revealed")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()

    fireEvent.pointerDown(quote, { clientX: 0, clientY: 0, button: 0 })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(quote.getAttribute("data-revealed")).toBe("true")
    fireEvent.pointerUp(quote)
    fireEvent.keyDown(quote, { key: "Escape" })
    expect(quote.getAttribute("data-revealed")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })
})
