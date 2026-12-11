import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessageReactions } from "./message-reactions"
import { messageReactionChipVariants, messageReactionsVariants } from "./message-reactions.variants"
import Example from "./examples/message-reactions"
import type { MessageReaction } from "./message-reactions.types"

const REACTIONS: MessageReaction[] = [
  { id: "like", emoji: "👍", label: "thumbs up", count: 3 },
  { id: "heart", emoji: "❤️", label: "heart", count: 1, active: true },
]

describe("MessageReactions", () => {
  it("renders toggle chips with counts and pressed state", () => {
    render(<MessageReactions reactions={REACTIONS} />)
    const like = screen.getByRole("button", { name: /thumbs up, 3 reactions/ })
    const heart = screen.getByRole("button", { name: /heart, 1 reaction, you reacted/ })
    expect(like.getAttribute("aria-pressed")).toBe("false")
    expect(heart.getAttribute("aria-pressed")).toBe("true")
  })

  it("toggles its own state when uncontrolled", () => {
    render(<MessageReactions reactions={REACTIONS} />)
    const like = screen.getByRole("button", { name: /thumbs up, 3 reactions/ })
    fireEvent.click(like)
    expect(screen.getByRole("button", { name: /thumbs up, 4 reactions, you reacted/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /thumbs up, 4 reactions, you reacted/ }))
    expect(screen.getByRole("button", { name: /thumbs up, 3 reactions$/ })).toBeTruthy()
  })

  it("reports the next state to a controlling parent without mutating props", () => {
    const onToggle = vi.fn()
    render(<MessageReactions reactions={REACTIONS} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole("button", { name: /heart/ }))
    expect(onToggle).toHaveBeenCalledWith(REACTIONS[1], false)
    // controlled: display still follows props
    expect(screen.getByRole("button", { name: /heart, 1 reaction, you reacted/ })).toBeTruthy()
  })

  it("disables chips when disabled", () => {
    render(<MessageReactions reactions={REACTIONS} disabled />)
    expect((screen.getByRole("button", { name: /thumbs up/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("chip variants carry the active brand token", () => {
    expect(messageReactionChipVariants({ active: true })).toContain("bg-brand/10")
    expect(messageReactionsVariants({ size: "sm" })).toContain("text-xs")
    expect(messageReactionChipVariants({ active: false })).not.toContain("font-bold")
  })

  it("chips carry press polish and 44px touch height", () => {
    const classes = messageReactionChipVariants({ active: false })
    expect(classes).toContain("active:scale-[0.98]")
    expect(classes).toContain("duration-[120ms]")
    expect(classes).toContain("min-h-11")
    expect(classes).not.toContain("active:scale-95")
  })

  it("animates the count when it changes and pops the glyph on activate", () => {
    render(<MessageReactions reactions={REACTIONS} />)
    const like = screen.getByRole("button", { name: /thumbs up, 3 reactions/ })
    expect(like.querySelector("span")?.className).not.toContain("s02-check-pop")
    fireEvent.click(like)
    const active = screen.getByRole("button", { name: /thumbs up, 4 reactions, you reacted/ })
    expect(active.querySelector("span")?.className).toContain("s02-check-pop")
    const count = active.querySelector('[data-slot="message-reaction-count"]')
    expect(count?.textContent).toBe("4")
    expect(count?.className).toContain("s02-check-pop")
  })

  it("keeps the small chip at a 44px touch height on small screens", () => {
    const classes = messageReactionChipVariants({ active: false, size: "sm" })
    expect(classes).toContain("min-h-11")
    expect(classes).toContain("sm:min-h-6")
  })

  it("example hands over permanently on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("example toggle updates the count", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /celebrate, 2 reactions/ }))
    expect(screen.getByRole("button", { name: /celebrate, 3 reactions, you reacted/ })).toBeTruthy()
  })
})
