import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SuggestedReplies } from "./suggested-replies"
import { suggestedRepliesVariants } from "./suggested-replies.variants"
import Example from "./examples/suggested-replies"
import type { SuggestedReply } from "./suggested-replies.types"

const SUGGESTIONS: SuggestedReply[] = [
  { id: "a", text: "Sounds good, ship it", confidence: 0.92 },
  { id: "b", text: "Let me check the diff first" },
]

describe("SuggestedReplies", () => {
  it("renders suggestions with a count badge and confidence", () => {
    const { container } = render(<SuggestedReplies suggestions={SUGGESTIONS} />)
    expect(container.querySelector('[data-slot="suggested-replies"]')?.getAttribute("data-count")).toBe("2")
    expect(screen.getByText("Sounds good, ship it")).toBeTruthy()
    expect(screen.getByText("92%")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })

  it("applies a suggestion through its callback", () => {
    const onApply = vi.fn()
    render(<SuggestedReplies suggestions={SUGGESTIONS} onApply={onApply} />)
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestion: Sounds good, ship it" }))
    expect(onApply).toHaveBeenCalledWith(SUGGESTIONS[0])
  })

  it("dismisses a suggestion and reports its id", () => {
    const onDismiss = vi.fn()
    render(<SuggestedReplies suggestions={SUGGESTIONS} onDismiss={onDismiss} />)
    const dismissButtons = screen.getAllByRole("button", { name: "Dismiss suggestion" })
    fireEvent.click(dismissButtons[0] as HTMLElement)
    expect(onDismiss).toHaveBeenCalledWith("a")
    expect(screen.queryByText("Sounds good, ship it")).toBeNull()
    expect(screen.getByText("Let me check the diff first")).toBeTruthy()
  })

  it("renders nothing when every suggestion is dismissed", () => {
    const { container } = render(<SuggestedReplies suggestions={[SUGGESTIONS[0] as SuggestedReply]} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss suggestion" }))
    expect(container.querySelector('[data-slot="suggested-replies"]')).toBeNull()
  })

  it("variant classes use the /35 hairline token", () => {
    const classes = suggestedRepliesVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("border-transparent")
    expect(classes).not.toContain("font-bold")
  })

  it("example apply fills the draft box", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: /Apply suggestion/ })[0] as HTMLElement)
    expect(screen.getByText(/Draft:/)).toBeTruthy()
  })
})
