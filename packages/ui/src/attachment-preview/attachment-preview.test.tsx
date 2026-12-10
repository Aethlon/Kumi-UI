/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AttachmentPreview } from "./attachment-preview"
import Example from "./examples/attachment-preview"

const Story = () => <Example />

const SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3C/svg%3E"

describe("attachment-preview", () => {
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

  it("reveals remove on a 500ms hold without deleting, then Escape cancels", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(
      <AttachmentPreview attachment={{ name: "notes.md", meta: "8 KB" }} onRemove={onRemove} />,
    )
    const card = container.querySelector('[data-slot="attachment-preview"]') as HTMLElement
    fireEvent.pointerDown(card, { button: 0, clientX: 6, clientY: 6 })
    expect(card.getAttribute("data-holding")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(card.getAttribute("data-revealed")).toBe("true")
    expect(screen.getByText(/Remove ready/)).toBeTruthy()
    const reveal = container.querySelector('[data-slot="attachment-preview-reveal"]') as HTMLElement
    expect(reveal.getAttribute("data-state")).toBe("open")
    expect(reveal.className).toContain("[grid-template-rows:1fr]")
    expect(onRemove).not.toHaveBeenCalled()

    fireEvent.keyDown(screen.getByRole("button", { name: "Remove notes.md" }), { key: "Escape" })
    expect(card.getAttribute("data-revealed")).toBeNull()
    expect(reveal.getAttribute("data-state")).toBe("closed")
    // The hint stays mounted for its collapse, then unmounts.
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.queryByText(/Remove ready/)).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("reveals from Shift+F10 and removes only via the visible Remove button", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(
      <AttachmentPreview attachment={{ name: "notes.md", meta: "8 KB" }} onRemove={onRemove} />,
    )
    const card = container.querySelector('[data-slot="attachment-preview"]') as HTMLElement
    const remove = screen.getByRole("button", { name: "Remove notes.md" })
    fireEvent.keyDown(remove, { key: "F10", shiftKey: true })
    expect(card.getAttribute("data-revealed")).toBe("true")
    expect(onRemove).not.toHaveBeenCalled()

    fireEvent.click(remove)
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it("cancels the hold on pointer drift past tolerance", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(
      <AttachmentPreview attachment={{ name: "notes.md" }} onRemove={onRemove} />,
    )
    const card = container.querySelector('[data-slot="attachment-preview"]') as HTMLElement
    fireEvent.pointerDown(card, { button: 0, clientX: 6, clientY: 6 })
    fireEvent.pointerMove(card, { clientX: 30, clientY: 6 })
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(card.getAttribute("data-revealed")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("gives actions 44px targets with press polish and fades the image in on load", () => {
    const { container } = render(
      <AttachmentPreview attachment={{ name: "relay.png", src: SVG, meta: "18 KB" }} onRemove={() => {}} />,
    )
    const remove = screen.getByRole("button", { name: "Remove relay.png" })
    expect(remove.className).toContain("size-11")
    expect(remove.className).toContain("active:scale-[0.98]")
    expect(screen.getByRole("button", { name: "Enlarge relay.png" }).className).toContain("size-11")

    const img = container.querySelector('[data-slot="attachment-preview"] img') as HTMLImageElement
    expect(img.className).toContain("opacity-0")
    fireEvent.load(img)
    expect(img.className).toContain("opacity-100")
    expect(container.querySelector('[data-slot="attachment-preview"]')?.getAttribute("data-loaded")).toBe("true")
  })
})
