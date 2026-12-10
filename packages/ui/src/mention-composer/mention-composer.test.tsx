import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MentionComposer } from "./mention-composer"

describe("MentionComposer", () => {
  it("renders a labelled draft and opens the panel on @", () => {
    render(<MentionComposer label="Announce" />)
    const field = screen.getByLabelText("Announce")
    expect(field).toBeTruthy()
    fireEvent.change(field, { target: { value: "Hi @" } })
    expect(screen.getByRole("listbox", { name: "People" })).toBeTruthy()
    expect(screen.getByRole("option", { name: /Ada Lovelace/i })).toBeTruthy()
  })

  it("picks with Enter and reports the mention", () => {
    const onValueChange = vi.fn()
    const onMentionSelect = vi.fn()
    render(<MentionComposer onValueChange={onValueChange} onMentionSelect={onMentionSelect} />)
    const field = screen.getByLabelText("Message")
    fireEvent.change(field, { target: { value: "Hi @ad" } })
    fireEvent.keyDown(field, { key: "ArrowDown" })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("Hi @Ada Lovelace ")
    expect(onMentionSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "ada" }))
  })

  it("dismisses with Escape and reopens via the Mention button", () => {
    render(<MentionComposer />)
    const field = screen.getByLabelText("Message")
    fireEvent.change(field, { target: { value: "Hi @" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(screen.queryByRole("listbox")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /mention/i }))
    expect(screen.getByRole("listbox", { name: "People" })).toBeTruthy()
  })
})
