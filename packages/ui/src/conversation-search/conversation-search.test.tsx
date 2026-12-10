import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConversationSearch } from "./conversation-search"

const CONVERSATIONS = [
  { id: "c1", title: "Launch planning", preview: "Cutover is Friday", meta: "08:42", unread: 3 },
  { id: "c2", title: "Design review", preview: "New onboarding mock", meta: "TUE" },
]

describe("ConversationSearch", () => {
  it("filters by title and preview with a live count", () => {
    render(<ConversationSearch conversations={CONVERSATIONS} />)
    const input = screen.getByLabelText(/search conversations/i)

    expect(screen.getByText("2 CHATS")).toBeTruthy()
    fireEvent.change(input, { target: { value: "onboarding" } })
    expect(screen.getByText("1 RESULT")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /open conversation: launch/i })).toBeNull()

    fireEvent.change(input, { target: { value: "zzz-no-match" } })
    expect(screen.getByText(/no conversations match/i)).toBeTruthy()
  })

  it("shows unread counts and reports selection", () => {
    const onSelect = vi.fn()
    render(<ConversationSearch conversations={CONVERSATIONS} onSelect={onSelect} />)

    expect(screen.getByText("3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /open conversation: launch planning/i }))
    expect(onSelect).toHaveBeenCalledWith(CONVERSATIONS[0])
  })

  it("clears with Escape and reports the change", () => {
    const onQueryChange = vi.fn()
    render(<ConversationSearch conversations={CONVERSATIONS} onQueryChange={onQueryChange} />)
    const input = screen.getByLabelText(/search conversations/i)

    fireEvent.change(input, { target: { value: "launch" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect((input as HTMLInputElement).value).toBe("")
    expect(onQueryChange).toHaveBeenLastCalledWith("")
  })

  it("shows the empty label when there are no conversations", () => {
    render(<ConversationSearch conversations={[]} emptyLabel="No chats yet." />)
    expect(screen.getByText("No chats yet.")).toBeTruthy()
  })
})
