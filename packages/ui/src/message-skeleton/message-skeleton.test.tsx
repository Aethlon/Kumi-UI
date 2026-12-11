import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MessageSkeleton } from "./message-skeleton"
import { messageSkeletonVariants } from "./message-skeleton.variants"
import Example from "./examples/message-skeleton"

describe("MessageSkeleton", () => {
  it("renders avatar, bubble lines, and meta blocks", () => {
    const { container } = render(<MessageSkeleton lines={3} />)
    const root = container.querySelector('[data-slot="message-skeleton"]')
    expect(root?.getAttribute("data-lines")).toBe("3")
    // avatar + 3 lines + meta
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(5)
    expect(screen.getByRole("status", { name: "Loading message" })).toBeTruthy()
  })

  it("hides avatar and meta when asked", () => {
    const { container } = render(<MessageSkeleton lines={2} showAvatar={false} showMeta={false} />)
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(2)
  })

  it("aligns outgoing placeholders to the end", () => {
    const { container } = render(<MessageSkeleton align="end" />)
    expect(container.querySelector('[data-slot="message-skeleton"]')?.getAttribute("data-align")).toBe("end")
    expect(container.querySelector('[data-slot="message-skeleton"]')?.className).toContain("flex-row-reverse")
  })

  it("variant classes stay token-only", () => {
    const classes = messageSkeletonVariants({ align: "end", size: "lg" })
    expect(classes).toContain("flex-row-reverse")
    expect(classes).not.toContain("font-bold")
  })

  it("marks the placeholder busy and fades it in instead of popping", () => {
    const { container } = render(<MessageSkeleton />)
    const root = container.querySelector('[data-slot="message-skeleton"]')
    expect(root?.getAttribute("aria-busy")).toBe("true")
    expect(root?.className).toContain("s02-overlay-in")
  })

  it("example starts loading and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getByRole("status", { name: "Loading message" })).toBeTruthy()
    expect(screen.getByText(/Loading message · 2 lines/)).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
