import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThreadReply } from "./thread-reply"

describe("ThreadReply", () => {
  it("renders parent preview, body and nested replies", () => {
    render(<ThreadReply sender="Mira" time="09:18" parentAuthor="You" parentText="Ship at noon?" message="Yes." replyCount={1}><p>Nested reply</p></ThreadReply>)
    expect(screen.getByText(/Ship at noon/)).toBeTruthy()
    expect(screen.getByText("Yes.")).toBeTruthy()
    expect(screen.getByText("Nested reply")).toBeTruthy()
  })
  it("collapses nested replies and notifies", () => {
    const onChange = vi.fn()
    render(<ThreadReply message="Body" replyCount={1} onExpandedChange={onChange}><p>Nested</p></ThreadReply>)
    fireEvent.click(screen.getByRole("button", { name: /1 reply/i }))
    expect(screen.queryByText("Nested")).toBeNull()
    expect(onChange).toHaveBeenCalledWith(false)
  })
})
