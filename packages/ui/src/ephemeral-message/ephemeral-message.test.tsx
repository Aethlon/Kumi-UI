/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EphemeralMessage } from "./ephemeral-message"
import Example from "./examples/ephemeral-message"

const Story = () => <Example />

describe("ephemeral-message", () => {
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

describe("EphemeralMessage hold and swipe", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  function renderNote(onExpire = vi.fn()) {
    const utils = render(
      <EphemeralMessage durationMs={4000} onExpire={onExpire}>
        Link copied
      </EphemeralMessage>
    )
    const root = utils.container.querySelector(
      '[data-slot="ephemeral-message"]'
    ) as HTMLElement
    return { ...utils, root, onExpire }
  }

  it("dismisses when a horizontal drag crosses the threshold", () => {
    vi.useFakeTimers()
    const { container, root, onExpire } = renderNote()
    fireEvent.pointerDown(root, { pointerId: 7, clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 7, clientX: 100, clientY: 0 })
    expect(root.style.transform).toContain("translateX(100px)")
    expect(root.getAttribute("data-swiping")).toBe("true")
    fireEvent.pointerUp(root, { pointerId: 7, clientX: 100, clientY: 0 })
    expect(onExpire).toHaveBeenCalledTimes(1)
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(container.querySelector('[data-slot="ephemeral-message"]')).toBeNull()
    expect(screen.queryByText("Link copied")).toBeNull()
  })

  it("marks the staged fade-out before unmounting and carries a focus ring", () => {
    vi.useFakeTimers()
    const { root, onExpire } = renderNote()
    expect(root.className).toContain("focus-visible:ring-3")
    expect(root.getAttribute("tabIndex")).toBe("0")
    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(onExpire).toHaveBeenCalledTimes(1)
    expect(root.getAttribute("data-expiring")).toBe("true")
    expect(root.className).toContain("opacity-0")
  })

  it("snaps back below the threshold without expiring", () => {
    vi.useFakeTimers()
    const { root, onExpire } = renderNote()
    fireEvent.pointerDown(root, { pointerId: 7, clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 7, clientX: 40, clientY: 0 })
    fireEvent.pointerUp(root, { pointerId: 7, clientX: 40, clientY: 0 })
    expect(onExpire).not.toHaveBeenCalled()
    expect(root.style.transform).toContain("translateX(0px)")
    expect(root.getAttribute("data-swiping")).toBeNull()
  })

  it("cancels the swipe when the drag goes vertical (scroll wins)", () => {
    vi.useFakeTimers()
    const { root, onExpire } = renderNote()
    fireEvent.pointerDown(root, { pointerId: 7, clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 7, clientX: 4, clientY: 60 })
    fireEvent.pointerUp(root, { pointerId: 7, clientX: 4, clientY: 60 })
    expect(onExpire).not.toHaveBeenCalled()
    expect(root.style.transform).toContain("translateX(0px)")
  })

  it("holding pauses the countdown; release resumes it", () => {
    vi.useFakeTimers()
    const { root, onExpire } = renderNote()
    fireEvent.pointerDown(root, { pointerId: 7, clientX: 0, clientY: 0, button: 0 })
    expect(root.getAttribute("data-held")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onExpire).not.toHaveBeenCalled()
    fireEvent.pointerUp(root, { pointerId: 7, clientX: 0, clientY: 0 })
    expect(root.getAttribute("data-held")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(onExpire).toHaveBeenCalledTimes(1)
  })
})
