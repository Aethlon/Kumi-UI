/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Message, MessageHeader } from "./message"
import Example from "./examples/message"

const Story = () => <Example />

describe("message", () => {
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

describe("message focus and hover equivalents", () => {
  it("gives a long-press row a visible focus ring and focus-within header/avatar states", () => {
    const { container } = render(
      <Message onLongPress={() => undefined}>
        <MessageHeader>Assistant</MessageHeader>
      </Message>,
    )
    const row = container.querySelector('[data-slot="message"]')
    expect(row?.className).toContain("focus-visible:ring-3")
    expect(row?.className).toContain("focus-visible:ring-ring/50")
    expect(container.querySelector('[data-slot="message-header"]')?.className).toContain(
      "group-focus-within/message:text-foreground/70",
    )
  })
})

describe("message long press", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("fires at the threshold, shows pressing progress, and swallows the click", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const onClick = vi.fn()
    const { container } = render(
      <Message onLongPress={onLongPress} onClick={onClick}>
        Body
      </Message>
    )
    const el = container.querySelector('[data-slot="message"]') as HTMLElement
    fireEvent.pointerDown(el, { clientX: 0, clientY: 0, button: 0 })
    expect(el.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onLongPress).toHaveBeenCalledTimes(1)
    fireEvent.pointerUp(el)
    fireEvent.click(el)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("cancels when the pointer moves 10px before the threshold", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const { container } = render(<Message onLongPress={onLongPress}>Body</Message>)
    const el = container.querySelector('[data-slot="message"]') as HTMLElement
    fireEvent.pointerDown(el, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(el, { clientX: 10, clientY: 0 })
    expect(el.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onLongPress).not.toHaveBeenCalled()
  })

  it("cancels on Escape and fires on Shift+F10", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const { container, unmount } = render(<Message onLongPress={onLongPress}>Body</Message>)
    const el = container.querySelector('[data-slot="message"]') as HTMLElement
    fireEvent.pointerDown(el, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(el, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onLongPress).not.toHaveBeenCalled()

    unmount()
    const second = render(<Message onLongPress={onLongPress}>Body</Message>)
    const el2 = second.container.querySelector('[data-slot="message"]') as HTMLElement
    fireEvent.keyDown(el2, { key: "F10", shiftKey: true })
    expect(onLongPress).toHaveBeenCalledTimes(1)
  })
})
