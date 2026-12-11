import { fireEvent, render, screen, waitFor } from "@testing-library/react"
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

  it("stages dismissal: callback fires at once, the row leaves after its exit state", async () => {
    const onDismiss = vi.fn()
    const { container } = render(<SuggestedReplies suggestions={SUGGESTIONS} onDismiss={onDismiss} />)
    const dismissButtons = screen.getAllByRole("button", { name: "Dismiss suggestion" })
    fireEvent.click(dismissButtons[0] as HTMLElement)
    expect(onDismiss).toHaveBeenCalledWith("a")
    const leaving = container.querySelector('[data-suggestion-id="a"]')
    expect(leaving?.getAttribute("data-leaving")).toBe("true")
    expect(leaving?.className).toContain("ease-[var(--ease-exit)]")
    await waitFor(() => expect(screen.queryByText("Sounds good, ship it")).toBeNull())
    expect(screen.getByText("Let me check the diff first")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="suggested-replies"]')?.getAttribute("data-count"),
    ).toBe("1")
  })

  it("renders nothing when every suggestion is dismissed", async () => {
    const { container } = render(<SuggestedReplies suggestions={[SUGGESTIONS[0] as SuggestedReply]} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss suggestion" }))
    await waitFor(() =>
      expect(container.querySelector('[data-slot="suggested-replies"]')).toBeNull(),
    )
  })

  it("disables apply and dismiss when disabled", () => {
    render(<SuggestedReplies suggestions={SUGGESTIONS} disabled />)
    expect(
      screen.getAllByRole("button", { name: /apply suggestion/i })[0],
    ).toHaveProperty("disabled", true)
    expect(screen.getAllByRole("button", { name: "Dismiss suggestion" })[0]).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("variant classes use the /35 hairline token", () => {
    const classes = suggestedRepliesVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("border-transparent")
    expect(classes).not.toContain("font-bold")
  })

  it("example apply fills the draft box and hands the loop over", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: /Apply suggestion/ })[0] as HTMLElement)
    expect(screen.getByText(/Draft:/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/set 01 \/ 02/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
