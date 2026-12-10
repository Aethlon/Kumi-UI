import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmojiComposer } from "./emoji-composer"

describe("EmojiComposer", () => {
  it("renders a searchable grid and labelled draft", () => {
    render(<EmojiComposer label="React with emoji" />)
    expect(screen.getByText("React with emoji")).toBeTruthy()
    expect(screen.getByLabelText("Search emoji")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    expect(screen.getByRole("button", { name: /rocket emoji/i })).toBeTruthy()
  })

  it("inserts the picked emoji into the draft", () => {
    const onValueChange = vi.fn()
    const onEmojiSelect = vi.fn()
    render(<EmojiComposer defaultValue="Ship it" onValueChange={onValueChange} onEmojiSelect={onEmojiSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /rocket emoji/i }))
    expect(onValueChange).toHaveBeenCalledWith("Ship it 🚀 ")
    expect(onEmojiSelect).toHaveBeenCalledWith(expect.objectContaining({ name: "rocket" }))
  })

  it("filters by keyword and shows an empty state", () => {
    render(<EmojiComposer />)
    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "launch" } })
    expect(screen.getByRole("button", { name: /rocket emoji/i })).toBeTruthy()
    expect(screen.queryByRole("button", { name: /fire emoji/i })).toBeNull()
    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "zzzz" } })
    expect(screen.getByText(/No emoji match/)).toBeTruthy()
  })
})
