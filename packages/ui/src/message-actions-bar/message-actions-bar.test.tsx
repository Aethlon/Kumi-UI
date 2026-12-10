import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageActionsBar } from "./message-actions-bar"
import { messageActionsBarVariants } from "./message-actions-bar.variants"
import Example from "./examples/message-actions-bar"

describe("MessageActionsBar", () => {
  it("renders the shared copy and feedback actions in a bordered bar", () => {
    const { container } = render(<MessageActionsBar text="Hello" />)
    const bar = container.querySelector('[data-slot="message-actions-bar"]')
    expect(bar?.className).toContain("border-border/35")
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Helpful" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Reply" })).toBeNull()
  })

  it("fires reply, copy, and feedback callbacks", async () => {
    const onReply = vi.fn()
    const onCopy = vi.fn()
    const onFeedback = vi.fn()
    render(<MessageActionsBar text="Hello" onReply={onReply} onCopy={onCopy} onFeedback={onFeedback} />)

    fireEvent.click(screen.getByRole("button", { name: "Reply" }))
    expect(onReply).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))

    fireEvent.click(screen.getByRole("button", { name: "Helpful" }))
    expect(onFeedback).toHaveBeenCalledWith("good")
  })

  it("shows regenerate only when a handler is provided", () => {
    const { rerender } = render(<MessageActionsBar text="Hello" />)
    expect(screen.queryByRole("button", { name: "Regenerate" })).toBeNull()
    rerender(<MessageActionsBar text="Hello" onRegenerate={() => undefined} />)
    expect(screen.getByRole("button", { name: "Regenerate" })).toBeTruthy()
  })

  it("disables hover reveal when revealOnHover is false", () => {
    const { container } = render(<MessageActionsBar text="Hello" revealOnHover={false} />)
    expect(container.querySelector('[data-slot="message-actions-bar"]')?.className).not.toContain(
      "group-hover/message"
    )
  })

  it("variant classes use tokens only", () => {
    const classes = messageActionsBarVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("border-transparent")
    expect(classes).not.toContain("font-bold")
  })

  it("example reports the last action", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Helpful" }))
    expect(screen.getByText(/Feedback: good/)).toBeTruthy()
  })
})
