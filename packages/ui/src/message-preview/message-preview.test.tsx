import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessagePreview } from "./message-preview"
import Example from "./examples/message-preview"

describe("MessagePreview", () => {
  it("renders sender, preview, time and read receipt", () => {
    render(<MessagePreview sender="Mira" preview="Final draft." time="09:12" readState="read" hasAttachment unreadCount={2} />)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByText("Final draft.")).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByLabelText("Read")).toBeTruthy()
    expect(screen.getByLabelText("Has attachment")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })
  it("fires onSelect and can clear unread in the parent", () => {
    const onSelect = vi.fn()
    render(<MessagePreview sender="Mira" preview="Hi" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("reports read state and unread on the root for state assertions", () => {
    const { container } = render(
      <MessagePreview sender="Mira" preview="Hi" readState="read" unreadCount={3} onSelect={() => undefined} />,
    )
    const root = container.querySelector('[data-slot="message-preview"]')
    expect(root?.getAttribute("data-read-state")).toBe("read")
    expect(root?.getAttribute("data-unread")).toBe("true")
    const receipt = container.querySelector('[data-slot="message-preview-receipt"]')
    expect(receipt?.className).toContain("s02-check-pop")
    expect(receipt?.className).toContain("inline-flex")
  })

  it("re-keys the receipt and unread badge when the state advances (pop, never snap)", () => {
    const { container, rerender } = render(
      <MessagePreview sender="Mira" preview="Hi" readState="sent" unreadCount={2} onSelect={() => undefined} />,
    )
    const badge = () => container.querySelector('[data-slot="badge"]')
    expect(badge()?.textContent).toBe("2")
    expect(badge()?.className).toContain("s02-check-pop")
    rerender(
      <MessagePreview sender="Mira" preview="Hi" readState="read" unreadCount={0} onSelect={() => undefined} />,
    )
    expect(container.querySelector('[data-slot="message-preview"]')?.getAttribute("data-unread")).toBeNull()
    expect(badge()).toBeNull()
    expect(screen.getByLabelText("Read")).toBeTruthy()
  })

  it("gives interactive rows press feedback and a 44px target; static rows do not hover", () => {
    const { container, rerender } = render(
      <MessagePreview sender="Mira" preview="Hi" onSelect={() => undefined} />,
    )
    const button = container.querySelector('[data-slot="message-preview"]')
    expect(button?.className).toContain("min-h-11")
    expect(button?.className).toContain("active:scale-[0.99]")
    expect(button?.className).toContain("active:bg-accent/80")
    rerender(<MessagePreview sender="Mira" preview="Hi" />)
    const div = container.querySelector('[data-slot="message-preview"]')
    expect(div?.tagName).toBe("DIV")
    expect(div?.className).toContain("hover:bg-transparent")
  })

  it("names unread count in the accessible label alongside the receipt word", () => {
    render(<MessagePreview sender="Mira" preview="Hi" readState="delivered" unreadCount={2} onSelect={() => undefined} />)
    expect(screen.getByRole("button", { name: /Mira, Delivered, 2 unread/ })).toBeTruthy()
  })
})

describe("MessagePreviewExample", () => {
  it("starts delivered with unread and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getByText(/delivered · unread 02/)).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
