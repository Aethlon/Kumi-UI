import { fireEvent, render, screen } from "@testing-library/react"

import { describe, expect, it, vi } from "vitest"

import { EmojiReactions } from "./emoji-reactions"
import { emojiReactionsVariants } from "./emoji-reactions.variants"
import Example from "./examples/emoji-reactions"

const THUMBS = "\u{1F44D}"
const HEART = "\u2764\uFE0F"

describe("EmojiReactions", () => {
  it("renders existing reactions as chips", () => {
    render(<EmojiReactions defaultReactions={[{ id: "like", emoji: THUMBS, label: "thumbs up", count: 2 }]} />)
    expect(screen.getByRole("button", { name: /thumbs up, 2 reactions/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Add reaction" })).toBeTruthy()
  })

  it("adds a new reaction from the picker and reports it", () => {
    const onChange = vi.fn()
    render(
      <EmojiReactions
        defaultReactions={[{ id: "like", emoji: THUMBS, label: "thumbs up", count: 2 }]}
        onChange={onChange}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Add reaction" }))
    fireEvent.click(screen.getByRole("menuitem", { name: "React with heart" }))
    expect(screen.getByRole("button", { name: /heart, 1 reaction, you reacted/ })).toBeTruthy()
    expect(onChange).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ emoji: HEART, count: 1, active: true })])
    )
  })

  it("removing your reaction through its chip drops the count", () => {
    render(
      <EmojiReactions
        defaultReactions={[
          { id: "like", emoji: THUMBS, label: "thumbs up", count: 2 },
          { id: "heart", emoji: HEART, label: "heart", count: 1, active: true },
        ]}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: /heart, 1 reaction, you reacted/ }))
    expect(screen.queryByRole("button", { name: /heart,/ })).toBeNull()
    expect(screen.getByRole("button", { name: /thumbs up, 2 reactions/ })).toBeTruthy()
  })

  it("variant classes stay token-only", () => {
    const classes = emojiReactionsVariants({ size: "sm" })
    expect(classes).toContain("flex-col")
    expect(classes).not.toContain("font-bold")
  })

  it("example picker adds a reaction to the message", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add reaction" }))
    fireEvent.click(screen.getByRole("menuitem", { name: "React with celebrate" }))
    expect(screen.getByRole("button", { name: /celebrate, 1 reaction, you reacted/ })).toBeTruthy()
  })
})
