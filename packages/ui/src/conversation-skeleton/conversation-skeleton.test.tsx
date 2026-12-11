import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ConversationSkeleton } from "./conversation-skeleton"
import { conversationSkeletonVariants } from "./conversation-skeleton.variants"
import Example from "./examples/conversation-skeleton"

describe("ConversationSkeleton", () => {
  it("renders header, messages, and composer placeholders", () => {
    const { container } = render(<ConversationSkeleton messages={2} />)
    expect(container.querySelector('[data-slot="conversation-skeleton"]')?.getAttribute("data-messages")).toBe("2")
    expect(container.querySelectorAll('[data-slot="message-skeleton"]').length).toBe(2)
    expect(container.querySelector("[data-conversation-skeleton-header]")).toBeTruthy()
    expect(container.querySelector("[data-conversation-skeleton-composer]")).toBeTruthy()
    expect(screen.getByRole("status", { name: "Loading conversation" })).toBeTruthy()
  })

  it("alternates incoming and outgoing alignment", () => {
    const { container } = render(<ConversationSkeleton messages={3} />)
    const aligns = [...container.querySelectorAll('[data-slot="message-skeleton"]')].map((el) =>
      el.getAttribute("data-align")
    )
    expect(aligns).toEqual(["start", "end", "start"])
  })

  it("hides header and composer when asked", () => {
    const { container } = render(<ConversationSkeleton messages={1} showHeader={false} showComposer={false} />)
    expect(container.querySelector("[data-conversation-skeleton-header]")).toBeNull()
    expect(container.querySelector("[data-conversation-skeleton-composer]")).toBeNull()
    expect(container.querySelectorAll('[data-slot="message-skeleton"]').length).toBe(1)
  })

  it("announces busy state and enters with a motion-safe fade", () => {
    const { container } = render(<ConversationSkeleton messages={1} />)
    const root = container.querySelector('[data-slot="conversation-skeleton"]')
    expect(root?.getAttribute("aria-busy")).toBe("true")
    expect(root?.className).toContain("motion-safe:s02-dialog-in")
    expect(root?.className).toContain("motion-reduce:transition-none")
  })

  it("quiet variant drops the border chrome", () => {
    expect(conversationSkeletonVariants({ variant: "quiet" })).toContain("border-transparent")
    expect(conversationSkeletonVariants({ variant: "quiet" })).not.toContain("font-bold")
  })

  it("example toggles the whole thread", () => {
    render(<Example />)
    expect(screen.getByRole("status", { name: "Loading conversation" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show loaded thread" }))
    expect(screen.getByText(/All set on my side/)).toBeTruthy()
    expect(screen.queryByRole("status", { name: "Loading conversation" })).toBeNull()
  })
})
