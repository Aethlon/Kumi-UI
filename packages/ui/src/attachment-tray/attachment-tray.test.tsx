/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AttachmentTray } from "./attachment-tray"
import Example from "./examples/attachment-tray"

const Story = () => <Example />

const ITEMS = [
  { id: "1", name: "reference.png", meta: "1.2 MB" },
  { id: "2", name: "brief.md", meta: "8 KB" },
]

describe("attachment-tray", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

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

  it("reveals remove on a long press without removing, and the button then removes after the exit", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<AttachmentTray attachments={ITEMS} onRemove={onRemove} />)
    const wrap = container.querySelector('[data-slot="attachment-chip-wrap"]') as HTMLElement
    fireEvent.pointerDown(wrap, { button: 0, clientX: 10, clientY: 10 })
    expect(wrap.getAttribute("data-holding")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(wrap.getAttribute("data-revealed")).toBe("true")
    expect(screen.getByText(/Remove revealed for reference\.png/)).toBeTruthy()
    const reveal = container.querySelector('[data-slot="attachment-tray-reveal"]') as HTMLElement
    expect(reveal.getAttribute("data-state")).toBe("open")
    expect(reveal.className).toContain("[grid-template-rows:1fr]")
    expect(onRemove).not.toHaveBeenCalled()

    // A genuine second tap on Remove (pointerdown resets the hold flag).
    const removeButton = screen.getByRole("button", { name: "Remove reference.png" })
    fireEvent.pointerDown(removeButton, { button: 0, clientX: 4, clientY: 4 })
    fireEvent.pointerUp(removeButton, { clientX: 4, clientY: 4 })
    fireEvent.click(removeButton)
    expect(onRemove).not.toHaveBeenCalled()
    act(() => {
      vi.advanceTimersByTime(180)
    })
    expect(onRemove).toHaveBeenCalledWith("1")
  })

  it("reveals on a left swipe past threshold and snaps back below it", () => {
    const onRemove = vi.fn()
    const { container, rerender } = render(<AttachmentTray attachments={ITEMS} onRemove={onRemove} />)
    const wrap = container.querySelector('[data-slot="attachment-chip-wrap"]') as HTMLElement

    // Short swipe: snaps back, nothing revealed.
    fireEvent.pointerDown(wrap, { button: 0, clientX: 100, clientY: 10 })
    fireEvent.pointerMove(wrap, { clientX: 80, clientY: 10 })
    expect(wrap.getAttribute("data-drag-x")).toBe("-20")
    // While the finger is down position tracks 1:1, with no transition.
    expect(wrap.className).toContain("transition-none")
    fireEvent.pointerUp(wrap, { clientX: 80, clientY: 10 })
    expect(wrap.getAttribute("data-drag-x")).toBeNull()
    expect(wrap.getAttribute("data-revealed")).toBeNull()

    rerender(<AttachmentTray attachments={ITEMS} onRemove={onRemove} />)
    const wrap2 = container.querySelector('[data-slot="attachment-chip-wrap"]') as HTMLElement
    fireEvent.pointerDown(wrap2, { button: 0, clientX: 100, clientY: 10 })
    fireEvent.pointerMove(wrap2, { clientX: 40, clientY: 10 })
    expect(wrap2.getAttribute("data-drag-x")).toBe("-60")
    fireEvent.pointerUp(wrap2, { clientX: 40, clientY: 10 })
    expect(wrap2.getAttribute("data-revealed")).toBe("true")
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("reveals from Shift+F10 and dismisses with Escape", () => {
    const onRemove = vi.fn()
    const { container } = render(<AttachmentTray attachments={ITEMS} onRemove={onRemove} />)
    const wrap = container.querySelector('[data-slot="attachment-chip-wrap"]') as HTMLElement
    const remove = screen.getByRole("button", { name: "Remove reference.png" })
    fireEvent.keyDown(remove, { key: "F10", shiftKey: true })
    expect(wrap.getAttribute("data-revealed")).toBe("true")
    fireEvent.keyDown(remove, { key: "Escape" })
    expect(wrap.getAttribute("data-revealed")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("cancels the hold when the pointer drifts, and removes directly via the X button", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<AttachmentTray attachments={ITEMS} onRemove={onRemove} />)
    const wrap = container.querySelector('[data-slot="attachment-chip-wrap"]') as HTMLElement
    fireEvent.pointerDown(wrap, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(wrap, { clientX: 10, clientY: 30 })
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(wrap.getAttribute("data-revealed")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Remove brief.md" }))
    act(() => {
      vi.advanceTimersByTime(180)
    })
    expect(onRemove).toHaveBeenCalledWith("2")
  })
})
