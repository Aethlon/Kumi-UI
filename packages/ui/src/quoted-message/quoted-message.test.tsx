import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuotedMessage } from "./quoted-message"

describe("QuotedMessage", () => {
  it("renders quote block and reply body", () => {
    render(<QuotedMessage quotedAuthor="Mira" quotedTime="09:10" quotedText="Board is stale.">Refreshed it.</QuotedMessage>)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByText("Board is stale.")).toBeTruthy()
    expect(screen.getByText("Refreshed it.")).toBeTruthy()
    expect(screen.getByText("09:10")).toBeTruthy()
  })
  it("fires onJump from the jump action", () => {
    const onJump = vi.fn()
    render(<QuotedMessage quotedText="Hi" onJump={onJump}>Reply</QuotedMessage>)
    fireEvent.click(screen.getByRole("button", { name: /jump to original/i }))
    expect(onJump).toHaveBeenCalledTimes(1)
  })
  it("renders no jump button without a handler", () => {
    render(<QuotedMessage quotedText="Hi">Reply</QuotedMessage>)
    expect(screen.queryByRole("button")).toBeNull()
  })
})
