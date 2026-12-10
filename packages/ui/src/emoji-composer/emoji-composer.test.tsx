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

  it("keeps the grid scroll-contained with 44px pressable tiles", () => {
    render(<EmojiComposer />)
    const grid = screen.getByRole("group", { name: "Emoji" })
    expect(grid.className).toContain("overscroll-contain")
    expect(grid.className).toContain("overflow-y-auto")

    const rocket = screen.getByRole("button", { name: /rocket emoji/i })
    expect(rocket.className).toContain("min-h-11")
    expect(rocket.className).toContain("active:scale-[0.98]")
    expect(rocket.className).toContain("focus-visible:ring-3")
    expect(rocket.className).toContain("motion-reduce:transition-none")
  })

  it("reveals the last picked name and the empty state", () => {
    render(<EmojiComposer />)
    expect(screen.getByText("none picked yet").className).toContain("s02-reveal")

    fireEvent.click(screen.getByRole("button", { name: /fire emoji/i }))
    expect(screen.getByText("last: fire").className).toContain("s02-reveal")

    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "zzzz" } })
    expect(screen.getByText(/No emoji match/).className).toContain("s02-reveal")
  })

  it("disables search, grid and draft together", () => {
    render(<EmojiComposer disabled />)
    expect((screen.getByLabelText("Search emoji") as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: /rocket emoji/i }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByLabelText("Draft") as HTMLTextAreaElement).disabled).toBe(true)
  })
})
