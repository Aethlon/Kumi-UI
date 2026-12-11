import { act, fireEvent, render, screen } from "@testing-library/react"

import { afterEach, describe, expect, it, vi } from "vitest"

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

  it("picker entries carry press polish and 44px touch size", () => {
    render(<EmojiReactions defaultReactions={[]} />)
    fireEvent.click(screen.getByRole("button", { name: "Add reaction" }))
    const entry = screen.getByRole("menuitem", { name: "React with heart" })
    expect(entry.className).toContain("size-11")
    expect(entry.className).toContain("active:scale-[0.98]")
  })

  it("Escape closes the picker through its staged exit", () => {
    const { container } = render(<EmojiReactions defaultReactions={[]} />)
    fireEvent.click(screen.getByRole("button", { name: "Add reaction" }))
    const picker = container.querySelector("[data-emoji-picker]") as HTMLElement
    expect(picker.getAttribute("data-open")).toBe("true")
    expect(picker.className).toContain("data-open:s02-menu-in")
    expect(picker.className).toContain("data-closed:s02-menu-out")
    fireEvent.keyDown(picker, { key: "Escape" })
    expect(picker.getAttribute("data-closed")).toBe("true")
    expect(picker.className).toContain("data-closed:s02-menu-out")
    expect(screen.queryByRole("menuitem", { name: "React with heart" })).toBeNull()
    expect(screen.getByRole("button", { name: "Add reaction" }).getAttribute("aria-expanded")).toBe("false")
  })
})

describe("EmojiReactions long press", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("opens the picker at the threshold without toggling, swallowing the click", async () => {
    vi.useFakeTimers()
    const onChange = vi.fn()
    const { container } = render(
      <EmojiReactions
        defaultReactions={[{ id: "like", emoji: THUMBS, label: "thumbs up", count: 2 }]}
        onChange={onChange}
      />
    )
    const chip = screen.getByRole("button", { name: /thumbs up, 2 reactions/ })
    const host = container.querySelector('[data-slot="emoji-reactions-chips"]') as HTMLElement
    fireEvent.pointerDown(chip, { clientX: 0, clientY: 0, button: 0 })
    expect(host.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    vi.useRealTimers()
    expect(await screen.findByRole("menuitem", { name: "React with heart" })).toBeTruthy()
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.pointerUp(chip)
    fireEvent.click(chip)
    expect(chip.getAttribute("aria-pressed")).toBe("false")
    expect(onChange).not.toHaveBeenCalled()
  })

  it("cancels on a 10px move and on Escape, picker stays closed", () => {
    vi.useFakeTimers()
    const { container } = render(
      <EmojiReactions defaultReactions={[{ id: "like", emoji: THUMBS, label: "thumbs up", count: 2 }]} />
    )
    const chip = screen.getByRole("button", { name: /thumbs up, 2 reactions/ })

    fireEvent.pointerDown(chip, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.pointerMove(chip, { clientX: 10, clientY: 0 })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole("menuitem")).toBeNull()

    fireEvent.pointerDown(chip, { clientX: 0, clientY: 0, button: 0 })
    fireEvent.keyDown(chip, { key: "Escape" })
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole("menuitem")).toBeNull()
    expect(container.querySelector('[data-slot="emoji-reactions-chips"]')?.getAttribute("data-pressing")).toBeNull()
  })
})
