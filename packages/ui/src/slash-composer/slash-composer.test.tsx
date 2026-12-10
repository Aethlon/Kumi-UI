import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlashComposer } from "./slash-composer"

describe("SlashComposer", () => {
  it("opens the block panel for a slash at line start", () => {
    render(<SlashComposer />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "Notes\n/he" } })
    expect(screen.getByRole("listbox", { name: "Insert blocks" })).toBeTruthy()
    expect(screen.getByRole("option", { name: /heading/i })).toBeTruthy()
  })

  it("inserts the command text with Enter", () => {
    const onValueChange = vi.fn()
    const onCommandSelect = vi.fn()
    render(<SlashComposer onValueChange={onValueChange} onCommandSelect={onCommandSelect} />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "/todo" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("- [ ] ")
    expect(onCommandSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "todo" }))
  })

  it("does not open mid-line or after Escape", () => {
    render(<SlashComposer />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "see http://x" } })
    expect(screen.queryByRole("listbox")).toBeNull()
    fireEvent.change(field, { target: { value: "/he" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(screen.queryByRole("listbox")).toBeNull()
  })
})
